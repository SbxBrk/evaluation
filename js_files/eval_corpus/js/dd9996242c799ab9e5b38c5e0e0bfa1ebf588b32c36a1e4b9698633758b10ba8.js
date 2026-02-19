
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

}

class C1 extends f0 {

}

const v2 = new C1();

try { v2.constructor(); } catch (e) {}

const v4 = [4,-61572,9,1957989437,1073741824,128,-2];

const v7 = constructor();

const v8 = v7.AsyncDisposableStack;

function f9(a10) {

    return v7;

}

const v11 = new v8(C1, constructor);

v11.defer(Float64Array);

v11.adopt(v4, f9);

const v14 = v11.disposeAsync();

v14.catch(f9);

v14.then(Float64Array, constructor);

new Int16Array(268435456);