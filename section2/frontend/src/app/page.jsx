import MyButton from '@/components/MyButton';
import Card from '@/components/Card';
import React from 'react';
import Input from '@/components/Input';

const Home = () => {
  return (
    <div>
      <h1 className="text-center mt-5 font-bold text-3xl">
        Welcome to my home page....
      </h1>
      <p style={{ color: 'red', fontSize: 40, textAlign: 'center' }}>
        Inline CSS in JSX uses Objects
      </p>

      <MyButton>Submit</MyButton>
      <MyButton>Cancel</MyButton>
      <MyButton>Some text</MyButton>
      <MyButton>Ok</MyButton>
      <Card title={"My-Title-1"} description={"Some cards description"} btntext={"Click me"} />
      <Card title={"My-Title-2"} description={"Something"} btntext={"Click me"} />
      <Card title={"My-Title-3"} description={"Something more than else"} btntext={"Click me"}/>
      <Card title={"My-Title-4"} description={"Something something"} btntext={"Click me"}/>

      <div className="p-4 max-w-md mx-auto">
        <label For htmlFor="">Username</label>
        <Input type="text" placeholder="Enter your username" disabled={false} />
        <label For htmlFor="">Email</label>
        <Input type="Email" placeholder="Enter your email" disabled={true} />
      </div>

    </div>
  )
}

export default Home;