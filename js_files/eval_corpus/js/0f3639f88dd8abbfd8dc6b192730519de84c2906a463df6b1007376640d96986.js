
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Set();
FuzzerInjectionPoint(2);
function F5(a7) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    const v8 = this.constructor;
FuzzerInjectionPoint(5);
    try { new v8(3); } catch (e) {}
FuzzerInjectionPoint(6);
    this.a = a7;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v10 = new F5();
FuzzerInjectionPoint(9);
const v11 = v10?.constructor;
FuzzerInjectionPoint(10);
try { new v11(3); } catch (e) {}
FuzzerInjectionPoint(11);
new BigUint64Array();
FuzzerInjectionPoint(12);
function f19(a20, a21) {
FuzzerInjectionPoint(13);
    [-5.3328991124504875e+305,1.1438510951056284e+308,1.7976931348623157e+308,-1000000.0,-1.834347376665825,629.2680033058446,-2.2250738585072014e-308,4.761415468154258,-994198.1406828042];
FuzzerInjectionPoint(14);
    class C23 {

    }
FuzzerInjectionPoint(16);
    function f24() {
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
const v25 = f19(f19, f19);
FuzzerInjectionPoint(20);
try { v25.apply(-5, 3005); } catch (e) {}
FuzzerInjectionPoint(21);
try { Float32Array(v10, 3005, 13); } catch (e) {}
FuzzerInjectionPoint(22);
function f31(a32, a33) {
FuzzerInjectionPoint(23);
    return f31;
FuzzerInjectionPoint(24);
}