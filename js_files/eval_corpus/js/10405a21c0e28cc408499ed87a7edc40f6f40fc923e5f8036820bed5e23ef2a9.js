
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [255,536870889,-2147483648,-11];
FuzzerInjectionPoint(2);
const v1 = /4(?:foo)[\c~]/msgiy;
FuzzerInjectionPoint(3);
class C2 {

}
FuzzerInjectionPoint(5);
function f3(a4, a5) {
FuzzerInjectionPoint(6);
    function f6(a7, a8) {
FuzzerInjectionPoint(7);
        function f10(a11, a12, a13) {
FuzzerInjectionPoint(8);
            const v14 = {};
FuzzerInjectionPoint(9);
            return `bigint${v14}-2${v14}x4Mx${4294967296}Osvx${f3}sticky${4294967296}object${v14}QZ${v0}-4096${a8}object`;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        f10(f6, f10());
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    f6();
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f3(v1, C2);
FuzzerInjectionPoint(16);
class C20 {

}
FuzzerInjectionPoint(18);
f3();
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(20);
f3();
FuzzerInjectionPoint(21);
new C20();