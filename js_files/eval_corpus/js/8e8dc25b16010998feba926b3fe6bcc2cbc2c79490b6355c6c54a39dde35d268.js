
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-58284,14,-1073741824,7947,-1,255];
FuzzerInjectionPoint(2);
let v1 = 0;
FuzzerInjectionPoint(3);
for (let i = 0; i < 50; i++) {
FuzzerInjectionPoint(4);
    v1 < 9;
FuzzerInjectionPoint(5);
    const v4 = v0.toSpliced();
FuzzerInjectionPoint(6);
    function F5(a7, a8, a9) {
FuzzerInjectionPoint(7);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
        this.c = v4;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    v1++;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
function f11() {
FuzzerInjectionPoint(13);
    function f12(a13) {
FuzzerInjectionPoint(14);
        -f11;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    function f15(a16) {
FuzzerInjectionPoint(17);
        function f17() {
FuzzerInjectionPoint(18);
        }
FuzzerInjectionPoint(19);
        f17();
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    %OptimizeFunctionOnNextCall(f15);
FuzzerInjectionPoint(22);
    f15();
FuzzerInjectionPoint(23);
    f12();
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
f11();
FuzzerInjectionPoint(26);
f11();
FuzzerInjectionPoint(27);
%OptimizeMaglevOnNextCall(f11);
FuzzerInjectionPoint(28);
f11();
FuzzerInjectionPoint(29);