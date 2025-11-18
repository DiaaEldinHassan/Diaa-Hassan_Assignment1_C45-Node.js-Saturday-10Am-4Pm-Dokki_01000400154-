
var createCounter = function(init) {
    let value=init;
    function increment()
    {
        return ++value;
    }
    function reset()
    {
        return value=init;
    }
    function decrement()
    {
        return --value;
    }
    return {increment,decrement,reset};
};
    
