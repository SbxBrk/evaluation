
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}

Object.defineProperty(([-51497,128,-1073741824,-9007199254740992]).constructor, Symbol.asyncDispose, { enumerable: true, get: C0 });

const t3 = constructor().AsyncDisposableStack;

const v9 = new t3();

try { v9.use(Array); } catch (e) {}