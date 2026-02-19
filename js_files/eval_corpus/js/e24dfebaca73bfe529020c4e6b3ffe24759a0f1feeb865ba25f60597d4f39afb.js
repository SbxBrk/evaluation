
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1(a2, a3) {
FuzzerInjectionPoint(3);
    }
FuzzerInjectionPoint(4);
    f1();
FuzzerInjectionPoint(5);
    f1();
FuzzerInjectionPoint(6);
    %OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(7);
    f1();
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
const v11 = new BigInt64Array(1790);
FuzzerInjectionPoint(12);
for (const v15 in "toTimeString") {
FuzzerInjectionPoint(13);
    function F16(a18, a19, a20) {
FuzzerInjectionPoint(14);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    for (const v21 of v11) {
FuzzerInjectionPoint(17);
        Reflect.__proto__;
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    const v24 = new F16("toTimeString", 1886, 1886);
FuzzerInjectionPoint(20);
    class C26 extends Array {

    }
FuzzerInjectionPoint(22);
    class C27 {

    }
FuzzerInjectionPoint(24);
    new F16(v24, 256);
FuzzerInjectionPoint(25);
}