
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2.2250738585072014e-308,312773.9353575073,-8.660332832923912,-294075.4562355152,2.809964286354468,575906.4331372357,-1000000000.0];
FuzzerInjectionPoint(2);
const v1 = { __proto__: v0 };
FuzzerInjectionPoint(3);
function f3(a4, a5) {
FuzzerInjectionPoint(4);
    a5[3] = a5;
FuzzerInjectionPoint(5);
    const v9 = {

        g: v0,

        ["CLQ"](a7, a8) {
FuzzerInjectionPoint(8);
        },

    };
FuzzerInjectionPoint(10);
    return v9;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f3("CLQ", v1);
FuzzerInjectionPoint(13);
const v11 = /abc?/musg;
FuzzerInjectionPoint(14);
const v12 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(15);
function f13(a14, a15) {
FuzzerInjectionPoint(16);
    typeof f3(v0, a14).g === "undefined";
FuzzerInjectionPoint(17);
    return f13;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f13(v11);
FuzzerInjectionPoint(20);
f13(v11);
FuzzerInjectionPoint(21);
%OptimizeMaglevOnNextCall(f13);
FuzzerInjectionPoint(22);
f13(v12);