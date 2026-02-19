
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Map {

}
FuzzerInjectionPoint(3);
function f3(a4, a5) {
FuzzerInjectionPoint(4);
    const v6 = {};
FuzzerInjectionPoint(5);
    const v8 = Array();
FuzzerInjectionPoint(6);
    const v10 = ({ __proto__: v8 }).concat();
FuzzerInjectionPoint(7);
    Array[9] = 8n;
FuzzerInjectionPoint(8);
    typeof C1 === "bigint";
FuzzerInjectionPoint(9);
    v10?.__defineSetter__;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f3();
FuzzerInjectionPoint(12);
f3();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(14);
f3();