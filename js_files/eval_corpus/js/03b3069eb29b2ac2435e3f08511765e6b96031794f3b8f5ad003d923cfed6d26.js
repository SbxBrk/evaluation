
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
["b",0.0];
FuzzerInjectionPoint(2);
class C4 {

}
FuzzerInjectionPoint(4);
try { C4(); } catch (e) {}
FuzzerInjectionPoint(5);
C4.__defineGetter__;
FuzzerInjectionPoint(6);
new C4();
FuzzerInjectionPoint(7);
const v10 = /abc?/musg;
FuzzerInjectionPoint(8);
[3.0,9.365569336886505,-647.9933748150243,-1.597803968919998e+308,-1000000000000.0,0.9537029266120515,-437269.33180082566,1000000000.0,1.7543032826849344e+308];
FuzzerInjectionPoint(9);
function f13(a14, a15) {
FuzzerInjectionPoint(10);
    const v16 = ("0").__proto__;
FuzzerInjectionPoint(11);
    function f17(a18, a19, a20, a21) {
FuzzerInjectionPoint(12);
        constructor();
FuzzerInjectionPoint(13);
        Uint8Array = v16;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    "string" + v16;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f13(v10);
FuzzerInjectionPoint(18);
f13();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f13);
FuzzerInjectionPoint(20);
f13();