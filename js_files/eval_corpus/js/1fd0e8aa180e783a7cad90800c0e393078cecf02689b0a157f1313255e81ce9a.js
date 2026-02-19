
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
try {
FuzzerInjectionPoint(4);
    const v1 = C0.__proto__;
FuzzerInjectionPoint(5);
    [-2099546332,-65536,536870912,9007199254740991,-9007199254740992,56568] instanceof v1;
FuzzerInjectionPoint(6);
} catch(e4) {
FuzzerInjectionPoint(7);
    e4.stack;
FuzzerInjectionPoint(8);
}