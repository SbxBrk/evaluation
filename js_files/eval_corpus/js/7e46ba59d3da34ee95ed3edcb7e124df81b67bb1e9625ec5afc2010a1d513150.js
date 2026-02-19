
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 extends Uint8Array {

}
FuzzerInjectionPoint(3);
const v4 = [0.9409978191521052,4.0,-2.2250738585072014e-308,3.0,-931713.1898757524,522.0796530316695];
FuzzerInjectionPoint(4);
const v5 = [5.160688876257568,Infinity,1000000000.0];
FuzzerInjectionPoint(5);
const v6 = %WasmArray();
FuzzerInjectionPoint(6);
function f7(a8, a9, a10) {
FuzzerInjectionPoint(7);
    function f12() {
FuzzerInjectionPoint(8);
        for (let v13 = 0; v13 < 5; v13++) {
FuzzerInjectionPoint(9);
            -Date;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        try { v4.filter(v6); } catch (e) {}
FuzzerInjectionPoint(12);
        (7)[3];
FuzzerInjectionPoint(13);
        function F17(a19, a20, a21, a22) {
FuzzerInjectionPoint(14);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(15);
        }
FuzzerInjectionPoint(16);
        new F17(a10, 7, a10, v5);
FuzzerInjectionPoint(17);
        const v24 = new F17();
FuzzerInjectionPoint(18);
        F17(C2, 2, v24, v4);
FuzzerInjectionPoint(19);
        return f12;
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    try { f12(); } catch (e) {}
FuzzerInjectionPoint(22);
    return v6;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
f7();
FuzzerInjectionPoint(25);
f7();
FuzzerInjectionPoint(26);
%OptimizeFunctionOnNextCall(f7);
FuzzerInjectionPoint(27);
f7();