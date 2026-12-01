import { AbstractRepository } from "../../../lib/db/abstract.repository.js";
import { IFriendRequest } from "../interface/request.interface.js";
import { FriendRequest } from "../model/request.model.js";


export class FriendRequestRepository extends AbstractRepository<IFriendRequest>{
    constructor(){
        super(FriendRequest)
    }
}