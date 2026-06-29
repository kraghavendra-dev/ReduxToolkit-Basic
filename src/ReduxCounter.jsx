import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement, reset } from './store/slice/ReduxCounterSlice';

const ReduxCounter = () => {
  const value = useSelector((state) => state.ReduxCounter.count);
  
  const dispatch = useDispatch();
  
  const incrementValue = () =>{
    dispatch(increment())
  };
  
  const decrementValue = () =>{
    dispatch(decrement())
  };

  const resetValue = () =>{
    dispatch(reset())
  };

  return (
    <div style={{display:"flex", flexDirection:"column", justifyContent:"center", textAlign:"center"}}>
      <h1>Redux Toolkit Counter Component</h1>
      <h1>{value}</h1>
      <div style={{display:"flex", justifyContent:"center", gap:"5px"}}>
        <button onClick={incrementValue}>Increment</button>
        <button onClick={resetValue}>Reset</button>
        <button onClick={decrementValue}>Decrement</button>
        
      </div>
    </div>
  );
};

export default ReduxCounter;