
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = { 257: f0 };
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f3() {
FuzzerInjectionPoint(5);
    return f0;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f5() {
FuzzerInjectionPoint(8);
    function f8(a9, a10, a11, a12) {
FuzzerInjectionPoint(9);
        [-163530867,-4294967295,a10];
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    f8(-2.0, f0);
FuzzerInjectionPoint(12);
    function f15(a16) {
FuzzerInjectionPoint(13);
        const v17 = { a: -4294967295, a: -163530867 };
FuzzerInjectionPoint(14);
        Math.log2([536870912,4]);
FuzzerInjectionPoint(15);
        v17.a;
FuzzerInjectionPoint(16);
        try {
FuzzerInjectionPoint(17);
            new f3();
FuzzerInjectionPoint(18);
        } catch(e23) {
FuzzerInjectionPoint(19);
        }
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    f15(-4294967295);
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
f5();
FuzzerInjectionPoint(24);
f5();
FuzzerInjectionPoint(25);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(26);
f5();
FuzzerInjectionPoint(27);