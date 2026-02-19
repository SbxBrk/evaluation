
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2.220446049250313e-16,1.0,NaN,-2.0,NaN,-61.14853952622741,646692.2551328328,-1.4154078375240369e+308,-1.277940084382775e+308];
FuzzerInjectionPoint(2);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
    for (let [v6,v7,,v8] of "map") {
FuzzerInjectionPoint(4);
        v6.codePointAt(v7);
FuzzerInjectionPoint(5);
        return v0;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return a4;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
class C10 extends f2 {

}
FuzzerInjectionPoint(11);
new C10();
FuzzerInjectionPoint(12);
const v12 = new C10();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(14);
f2("map", v12, "map");