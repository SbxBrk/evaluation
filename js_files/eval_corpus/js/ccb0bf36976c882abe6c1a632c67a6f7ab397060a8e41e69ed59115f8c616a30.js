
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 51639;
FuzzerInjectionPoint(2);
let v1 = undefined;
FuzzerInjectionPoint(3);
v1 = {};
FuzzerInjectionPoint(4);
function f3() {
FuzzerInjectionPoint(5);
    const v4 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(6);
    const v5 = v4.at();
FuzzerInjectionPoint(7);
    v5 + v5;
FuzzerInjectionPoint(8);
    v0 = -1671812276;
FuzzerInjectionPoint(9);
    for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    ("function").charCodeAt("function");
FuzzerInjectionPoint(12);
    return v4;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f3();
FuzzerInjectionPoint(15);
f3();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(17);
f3();
FuzzerInjectionPoint(18);
class C15 {

}
FuzzerInjectionPoint(20);
new C15(3);