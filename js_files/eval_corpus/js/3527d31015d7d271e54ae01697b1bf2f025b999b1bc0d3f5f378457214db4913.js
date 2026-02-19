
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    a5 ?? a5;
FuzzerInjectionPoint(3);
    function f8(a9) {
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const v10 = f8.length;
FuzzerInjectionPoint(6);
    v10 >> v10;
FuzzerInjectionPoint(7);
    v10 / v10;
FuzzerInjectionPoint(8);
    v10 / v10;
FuzzerInjectionPoint(9);
    function f14(a15, a16, a17) {
FuzzerInjectionPoint(10);
        function f18() {
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        const v20 = Int16Array();
FuzzerInjectionPoint(13);
        [];
FuzzerInjectionPoint(14);
        const v22 = [];
FuzzerInjectionPoint(15);
        v22.flat();
FuzzerInjectionPoint(16);
        v22[10] = [-26408];
FuzzerInjectionPoint(17);
        Uint16Array(v20, f18, Uint16Array);
FuzzerInjectionPoint(18);
        Array();
FuzzerInjectionPoint(19);
        Uint32Array();
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    const v36 = Array(v10);
FuzzerInjectionPoint(22);
    try { v36.map(f8); } catch (e) {}
FuzzerInjectionPoint(23);
    class C38 {

        constructor(a40, a41) {
FuzzerInjectionPoint(25);
            v36["getUTCHours"]("getUTCHours", f14);
FuzzerInjectionPoint(26);
        }

    }
FuzzerInjectionPoint(28);
    try { C38.toString(); } catch (e) {}
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
f2("NT5s5", "object", "NT5s5");
FuzzerInjectionPoint(31);
class C46 extends f2 {

}
FuzzerInjectionPoint(33);
const v47 = new C46();
FuzzerInjectionPoint(34);
const t33 = v47.constructor;
FuzzerInjectionPoint(35);
new t33();
FuzzerInjectionPoint(36);
const v50 = new C46();
FuzzerInjectionPoint(37);
const t36 = v50.constructor;
FuzzerInjectionPoint(38);
new t36();
FuzzerInjectionPoint(39);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(40);
f2();