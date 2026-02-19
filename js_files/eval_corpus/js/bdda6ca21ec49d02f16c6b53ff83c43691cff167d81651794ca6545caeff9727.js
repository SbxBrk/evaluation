
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-34481];

const v2 = ([-51497,128,-1073741824,-9007199254740992]).constructor;

function f3() {

    return v0;

}

Object.defineProperty(v2, Symbol.asyncDispose, { enumerable: true, get: f3 });

const t6 = constructor().AsyncDisposableStack;

const v10 = new t6();

try { v10.use(Array); } catch (e) {}