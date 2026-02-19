
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C1 {

}
FuzzerInjectionPoint(6);
const t5 = C1.__proto__;
FuzzerInjectionPoint(7);
t5.prepareStackTrace = f0;
FuzzerInjectionPoint(8);
const v4 = new WeakSet();
FuzzerInjectionPoint(9);
try {
FuzzerInjectionPoint(10);
    v4.add();
FuzzerInjectionPoint(11);
} catch(e6) {
FuzzerInjectionPoint(12);
    e6.stack;
FuzzerInjectionPoint(13);
}