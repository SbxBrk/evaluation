
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-865879.4747004735];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(4);
        v3 >>> v3;
FuzzerInjectionPoint(5);
        const v6 = new Int32Array(127);
FuzzerInjectionPoint(6);
        v6[3] = v6;
FuzzerInjectionPoint(7);
        const v8 = v0.__proto__;
FuzzerInjectionPoint(8);
        v8.pop();
FuzzerInjectionPoint(9);
        v8[0] = -9.669007513562892e+307;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return Int32Array;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);