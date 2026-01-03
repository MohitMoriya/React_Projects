import { useState , useCallback,memo} from 'react';
import AddTweet from './AddTweet';
import TweetList from './TweetList';

const initialDummyTweets = [
  {id:0 , content: "Hello World!", likeCount: 5,createdAt: new Date()},
  {id:1 , content: "Learning React is fun!", likeCount: 10,createdAt: new Date()},
  {id:2 , content: "Let's build something awesome.", likeCount: 7,createdAt: new Date()}, 
];

const MemoizedAddTweet = memo(AddTweet);
function Twitter() {

    const [tweets,setTweets] = useState(initialDummyTweets);
     
    const handleAddTweet = useCallback((text) => {
        let nextId = tweets.length > 0 ? tweets[tweets.length - 1].id+1: 0;
        setTweets([...tweets,{
            content: text,
            likeCount: Math.floor(Math.random() * 10), // this is a random count
            id:nextId,
            createdAt: new Date()
        }])
    },[tweets])

    const handleEditTweet = useCallback((tweet) =>{ // this upcoming tweet is updated tweet
        setTweets(
            tweets.map((currentTweet)=>{
                if(currentTweet.id === tweet.id){
                    return tweet;
                }
                return currentTweet;
            })
        )
    },[]);

    const sortTweets = useCallback(() => {
        tweets.sort((a,b) => b.createdAt - a.createdAt); // descending order latest at top
        setTweets([...tweets]);
    },[tweets]);

 return(
  <>
    <MemoizedAddTweet onAddTweet={handleAddTweet} />
    <button onClick={sortTweets} > Sort Tweet By Created At </button>
    <TweetList tweets={tweets} onEditTweet={handleEditTweet} />
  </>

 );

}
export default Twitter;