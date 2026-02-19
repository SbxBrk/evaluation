
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigInt64Array(1790);
FuzzerInjectionPoint(2);
const v3 = [512,-51089,2147483648,1877933799];
FuzzerInjectionPoint(3);
for (const v8 in "toTimeString") {
FuzzerInjectionPoint(4);
    function F9(a11, a12, a13) {
FuzzerInjectionPoint(5);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    const v14 = new F9("toTimeString", 9, 256);
FuzzerInjectionPoint(8);
    for (const v15 of v2) {
FuzzerInjectionPoint(9);
        Reflect.__proto__;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    v3.__proto__ = v14;
FuzzerInjectionPoint(12);
    const v18 = new F9("toTimeString", 1886, 1886);
FuzzerInjectionPoint(13);
    new F9(v18, 256, 256);
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);