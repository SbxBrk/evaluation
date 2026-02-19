
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
new C1();
FuzzerInjectionPoint(4);
const v3 = new C1();
FuzzerInjectionPoint(5);
1.5987735777768587e+308 ^ 1.5987735777768587e+308;
FuzzerInjectionPoint(6);
[1.5987735777768587e+308,v3,-1000000.0];
FuzzerInjectionPoint(7);
[];
FuzzerInjectionPoint(8);
function f10() {
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v11 = f10();
FuzzerInjectionPoint(11);
v11 ?? v11;
FuzzerInjectionPoint(12);
function f13() {
FuzzerInjectionPoint(13);
    [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(14);
    const v17 = typeof v11 === "string";
FuzzerInjectionPoint(15);
    v17 && v17;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f13();
FuzzerInjectionPoint(18);
const v20 = f13();
FuzzerInjectionPoint(19);
v20 ?? v20;
FuzzerInjectionPoint(20);
%OptimizeMaglevOnNextCall(f13);
FuzzerInjectionPoint(21);
f13();