
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f1() {
FuzzerInjectionPoint(5);
    function f3(a4) {
FuzzerInjectionPoint(6);
        const v5 = [536870912,4];
FuzzerInjectionPoint(7);
        Math.log2(v5);
FuzzerInjectionPoint(8);
        try {
FuzzerInjectionPoint(9);
            new f0();
FuzzerInjectionPoint(10);
            v5.length;
FuzzerInjectionPoint(11);
        } catch(e10) {
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        return Math;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    f3(-4294967295);
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f1();
FuzzerInjectionPoint(18);
f1();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(20);
f1();
FuzzerInjectionPoint(21);
new Int8Array();
FuzzerInjectionPoint(22);