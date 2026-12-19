import React from 'react'

const CommentBox1 = ({data}) => {
  return data.map((comment)=>(
    <div  style={{marginLeft:"30px",borderLeft:"solid-Black"}}>
        <img className='w-16 p-2 rounded-full' src="https://i.redd.it/snoovatar/avatars/97a48e43-58a6-4dcc-b5d2-771bb374872b.png"/>

      <p>{comment.comment}</p>

      {comment.replies && <CommentBox1 data={comment.replies}/>}



    </div>
  ))
}

export default CommentBox1
