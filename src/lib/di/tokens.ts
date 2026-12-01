export const TOKENS = {
    UserService: Symbol('UserService'),
    PostService: Symbol('PostService'),
    AuthService: Symbol('AuthService'),

    UserController: Symbol('UserController'),
    PostController: Symbol('PostController'),
    AuthController: Symbol('AuthController'),

    UserRepository: Symbol('UserRepository'),
    PostRepository: Symbol('PostRepository'),
    AuthRepository: Symbol('AuthRepository'),
    BlockListRepository: Symbol('BlockListRepository'),
    FriendListRepository: Symbol('FriendListRepository'),
    FriendRequestRepository: Symbol('FriendRequestRepository'),



    s3CloudProvider: Symbol('s3CloudProvider'),
    CacheProvider: Symbol('CacheProvider'),
    NodeMailerProvider: Symbol('NodeMailerProvider'),
    MailjetProvider: Symbol('MailjetProvider'),
    FirebaseProvider: Symbol('FirebaseProvider'),

    CommentService: Symbol('CommentService'),
    CommentController: Symbol('CommentController'),
    CommentRepository: Symbol('CommentRepository'),
}