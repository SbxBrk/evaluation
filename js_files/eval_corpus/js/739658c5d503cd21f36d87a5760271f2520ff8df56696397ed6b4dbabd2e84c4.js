
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
const t2 = C1.__proto__;
FuzzerInjectionPoint(4);
t2.prepareStackTrace = 14;
FuzzerInjectionPoint(5);
try {
FuzzerInjectionPoint(6);
    WeakSet.add();
FuzzerInjectionPoint(7);
} catch(e5) {
FuzzerInjectionPoint(8);
    e5.stack;
FuzzerInjectionPoint(9);
}