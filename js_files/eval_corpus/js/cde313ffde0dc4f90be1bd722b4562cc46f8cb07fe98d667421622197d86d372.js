
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}

const v1 = [-51497,128,-1073741824,-9007199254740992];

Object.defineProperty(v1.constructor, Symbol.dispose, { enumerable: true, get: C0 });

const v7 = constructor(Symbol, v1, Array, constructor);

const v8 = v7.AsyncDisposableStack;

const v9 = new v8(Array, C0, v8, v7, v1);

try { v9.use(Array); } catch (e) {}