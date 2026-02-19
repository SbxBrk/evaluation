
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = f0.caller;
FuzzerInjectionPoint(5);
const v3 = [0.2577902317551829,1000000000000.0,-0.0];
FuzzerInjectionPoint(6);
const v4 = [-5.0,-4.0];
FuzzerInjectionPoint(7);
function f5(a6) {
FuzzerInjectionPoint(8);
    return v2;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
function F7(a9, a10, a11) {
FuzzerInjectionPoint(11);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(12);
    a10[1] = f5;
FuzzerInjectionPoint(13);
    this.g = a9;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v12 = new F7(v3, v4);
FuzzerInjectionPoint(16);
const t15 = v12.constructor;
FuzzerInjectionPoint(17);
const v14 = new t15(F7, v4);
FuzzerInjectionPoint(18);
const v15 = v14.g;
FuzzerInjectionPoint(19);
try { new v15(v15, v2); } catch (e) {}
FuzzerInjectionPoint(20);