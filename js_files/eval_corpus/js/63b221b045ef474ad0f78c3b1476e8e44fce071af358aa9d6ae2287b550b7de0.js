
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

}
FuzzerInjectionPoint(3);
new C3();
FuzzerInjectionPoint(4);
class C5 extends C3 {

    #g = "defineProperty";

}
FuzzerInjectionPoint(7);
C5.d = C5;
FuzzerInjectionPoint(8);
new C5();
FuzzerInjectionPoint(9);
new C5();
FuzzerInjectionPoint(10);
let v8 = 7;
FuzzerInjectionPoint(11);
v8 | v8;
FuzzerInjectionPoint(12);
function f10() {
FuzzerInjectionPoint(13);
    const v11 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(14);
    v11[0];
FuzzerInjectionPoint(15);
    for (let v13 = 0; v13 < 5; v13++) {
FuzzerInjectionPoint(16);
        v8--;
FuzzerInjectionPoint(17);
        const v15 = v11[v13];
FuzzerInjectionPoint(18);
        v15 + v15;
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f10();
FuzzerInjectionPoint(22);
try { f10("-4294967296"); } catch (e) {}
FuzzerInjectionPoint(23);
%OptimizeMaglevOnNextCall(f10);
FuzzerInjectionPoint(24);
f10();