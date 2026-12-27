import Category from "./model.js"
import CategoryRepository from "./repository.js"
import CategoryService from "./service.js"
import CategoryController from "./controller.js"
import CategoryRoute from "./route.js"
import CategoryValidation from "./validate.js"
import validate from "../../middlewares/validate.js"
import upload from "../../middlewares/upload.js"
import rateLimiter from "../../middlewares/ratelimit.js"
import multerConfig from "../../config/multer.js"
import FileStorage from "../../utils/file-storage.js"

const ICON_FOLDER = "category"

// Must match IMAGE_FOLDER in item/module.js: the category service deletes the
// image files of the items that are removed together with a category
const ITEM_IMAGE_FOLDER = "item"

// itemRepository comes from outside (see app.route.js)
const createCategoryModule = ({ itemRepository, categoryRepository = new CategoryRepository(Category), requireAdmin = (req, res, next) => next() }) => {
  const iconUploader = multerConfig.createUploader({
    folder: ICON_FOLDER,
    allowedTypes: { "image/svg+xml": ".svg", "image/webp": ".webp" },
    maxFileSize: 500 * 1024, // 500 KB
  })

  const iconStorage = new FileStorage({
    directory: multerConfig.getUploadDir(ICON_FOLDER),
  })

  const itemImageStorage = new FileStorage({
    directory: multerConfig.getUploadDir(ITEM_IMAGE_FOLDER),
  })

  const categoryService = new CategoryService({
    categoryRepository,
    itemRepository,
    iconStorage,
    itemImageStorage,
  })

  const categoryController = new CategoryController({ categoryService })

  const categoryRoute = new CategoryRoute({
    categoryController,
    categoryValidation: CategoryValidation,
    validate,
    uploadIcon: upload.uploadSingle(iconUploader, "icon"),
    removeUploadedFileOnError: upload.removeUploadedFileOnError,
    publicLimiter: rateLimiter.publicLimiter,
    adminLimiter: rateLimiter.adminLimiter,
    requireAdmin,
  })

  return {
    categoryRepository,
    categoryService,
    categoryController,
    categoryRouter: categoryRoute.router,
  }
}

export default createCategoryModule
