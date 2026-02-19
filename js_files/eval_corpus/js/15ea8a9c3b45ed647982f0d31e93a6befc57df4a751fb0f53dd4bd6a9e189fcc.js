
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor().Float16Array;

function f3() {

    function f4() {

        return f4;

    }

    return f4.AsyncDisposableStack.prototype;

}

function f7(a8) {

    return v2;

}

Object.defineProperty(v2, 2, { configurable: true, get: f3, set: f7 });

try { new v2(v2); } catch (e) {}