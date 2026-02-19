
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
-1955995772n | -1955995772n;
FuzzerInjectionPoint(2);
function f4() {
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C5 extends f4 {

}
FuzzerInjectionPoint(6);
const v6 = {};
FuzzerInjectionPoint(7);
function f7() {
FuzzerInjectionPoint(8);
    const v8 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(9);
    -v8.unshift();
FuzzerInjectionPoint(10);
    for (let v11 = 0; v11 < 5; v11++) {
FuzzerInjectionPoint(11);
        const v12 = v8[v11];
FuzzerInjectionPoint(12);
        v12 - v12;
FuzzerInjectionPoint(13);
        const v14 = v12 === v12;
FuzzerInjectionPoint(14);
        v14 && v14;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f7();
FuzzerInjectionPoint(18);
f7();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(20);
f7();