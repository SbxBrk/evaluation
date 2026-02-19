
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}

const v2 = this.DisposableStack;

const v3 = v2.prototype;

const v4 = new v2(v3, v3, v2, v2, v3);

v4.use(v3);

v4.defer(C0);

try { v4.dispose(); } catch (e) {}