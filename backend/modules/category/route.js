import { Router } from "express"

class CategoryRoute {
  constructor({
    categoryController,
    categoryValidation,
    validate,
    uploadIcon,
    removeUploadedFileOnError,
    publicLimiter,
    adminLimiter,
    requireAdmin,
  }) {
    this.controller = categoryController
    this.schemas = categoryValidation
    this.validate = validate
    this.uploadIcon = uploadIcon
    this.removeUploadedFileOnError = removeUploadedFileOnError
    this.publicLimiter = publicLimiter
    this.adminLimiter = adminLimiter
    this.requireAdmin = requireAdmin
    this.router = Router()

    this.#registerRoutes()
  }

  #registerRoutes() {
    const {
      controller,
      schemas,
      validate,
      uploadIcon,
      publicLimiter,
      adminLimiter,
      requireAdmin,
      router,
    } = this

    // The limiter always comes first: a blocked request is stopped before it
    // can upload a file, be validated or reach the database

    // Static path first, so "menu" is not read as an :id
    router.get("/menu", publicLimiter, controller.getMenu)

    router.get(
      "/",
      adminLimiter,
      requireAdmin,
      validate({ query: schemas.listCategoriesQuery }),
      controller.getAll
    )

    router.get(
      "/:id",
      adminLimiter,
      requireAdmin,
      validate({ params: schemas.categoryIdParams }),
      controller.getById
    )

    // multer must run before body validation: the body is multipart/form-data
    router.post(
      "/",
      adminLimiter,
      requireAdmin,
      uploadIcon,
      validate({ body: schemas.createCategoryBody }),
      controller.create
    )

    // params are validated first, so a bad id never causes a file to be written
    router.patch(
      "/:id",
      adminLimiter,
      requireAdmin,
      validate({ params: schemas.categoryIdParams }),
      uploadIcon,
      validate({ body: schemas.updateCategoryBody }),
      controller.update
    )

    router.delete(
      "/:id",
      adminLimiter,
      requireAdmin,
      validate({ params: schemas.categoryIdParams }),
      controller.delete
    )

    // Must stay last: deletes the uploaded file if any handler above failed
    router.use(this.removeUploadedFileOnError)
  }
}

export default CategoryRoute
