"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BooksModule = void 0;
var common_1 = require("@nestjs/common");
var mongoose_1 = require("@nestjs/mongoose");
var book_schema_1 = require("./schemas/book.schema");
var books_service_1 = require("./books.service");
var books_controller_1 = require("./books.controller");
var auth_module_1 = require("../auth/auth.module");
var authors_module_1 = require("../authors/authors.module");
var author_schema_1 = require("../authors/schemas/author.schema");
var BooksModule = /** @class */ (function () {
    function BooksModule() {
    }
    BooksModule = __decorate([
        (0, common_1.Module)({
            imports: [
                mongoose_1.MongooseModule.forFeature([{ name: book_schema_1.Book.name, schema: book_schema_1.BookSchema }]),
                mongoose_1.MongooseModule.forFeature([{ name: author_schema_1.Author.name, schema: author_schema_1.AuthorSchema }]),
                auth_module_1.AuthModule,
                authors_module_1.AuthorsModule,
            ],
            providers: [books_service_1.BooksService],
            controllers: [books_controller_1.BooksController],
        })
    ], BooksModule);
    return BooksModule;
}());
exports.BooksModule = BooksModule;
