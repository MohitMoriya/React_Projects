import '../CSS/Tweet.css'
import { useState } from 'react';

function Tweet({ tweetid,content , likeCount,createdAt ,onEdit}){ 
    const [isEditing,setIsEditing] = useState(false);
    return(

     <div className="tweet-wrapper">
 <div className="tweet-edit-wrapper">
     <div className="tweet-content">
           {(isEditing)? (
            <input
            type='text'
            value={content} 
            onChange={(e) => {
                onEdit({
                    id: tweetid,
                    content: e.target.value,
                    likeCount: likeCount,
                    createdAt: new Date(createdAt)

                })
            }}
            />
            ) : content}
        </div>
         
         <div className="edit-tweer">
            <button onClick={() => setIsEditing(!isEditing)}>{isEditing ? "Save" : "Edit"} </button>
         </div>

       </div>

        <div className="like-createdAt-wrapper">
            <div className="likes">
           <b> {likeCount} Likes </b>
        </div>

        <div className="created-at">
            <b>Tweeted at</b> {createdAt}
        </div>

        </div>

     </div>
    )
}

export default Tweet