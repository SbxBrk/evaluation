
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

}
FuzzerInjectionPoint(3);
new C2();
FuzzerInjectionPoint(4);
function f4() {
FuzzerInjectionPoint(5);
    const v6 = [4294967296,-9007199254740991,-103731848];
FuzzerInjectionPoint(6);
    v6[79] = 1;
FuzzerInjectionPoint(7);
    function f7(a8, a9, a10) {
FuzzerInjectionPoint(8);
        const v11 = v6[7];
FuzzerInjectionPoint(9);
        v11 ?? v11;
FuzzerInjectionPoint(10);
        function f13() {
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        function f14(a15, a16) {
FuzzerInjectionPoint(13);
            %OptimizeFunctionOnNextCall(f13);
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    f7(C2);
FuzzerInjectionPoint(17);
    f7();
FuzzerInjectionPoint(18);
    f7();
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f4();
FuzzerInjectionPoint(21);
f4();
FuzzerInjectionPoint(22);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(23);
f4();