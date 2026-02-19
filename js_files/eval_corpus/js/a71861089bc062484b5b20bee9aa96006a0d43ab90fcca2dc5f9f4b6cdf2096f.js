
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function F1(a3, a4) {
FuzzerInjectionPoint(3);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const v7 = Math.abs(-5.918996314904348);
FuzzerInjectionPoint(6);
    ++F1;
FuzzerInjectionPoint(7);
    v7 * v7;
FuzzerInjectionPoint(8);
    const v10 = [-5.0,1.258608627440243e+308,1000.0,-633.7865656586104,0.8736029730996737,-1.5682883909614458e+308,0.19349254048427067,-4.0];
FuzzerInjectionPoint(9);
    let v11;
FuzzerInjectionPoint(10);
    try { v11 = v10.findLastIndex(); } catch (e) {}
FuzzerInjectionPoint(11);
    const v12 = [-2147483648,-16175,52731,1759467096,2];
FuzzerInjectionPoint(12);
    function f13(a14, a15) {
FuzzerInjectionPoint(13);
        return a15;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    for (let v16 = 0; v16 < 5; v16++) {
FuzzerInjectionPoint(16);
        class C17 {

        }
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    try { v11(v10, v12); } catch (e) {}
FuzzerInjectionPoint(20);
    const v20 = new BigUint64Array();
FuzzerInjectionPoint(21);
    function F21(a23, a24, a25) {
FuzzerInjectionPoint(22);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
    F21.caller = F21;
FuzzerInjectionPoint(25);
    function f26() {
FuzzerInjectionPoint(26);
    }
FuzzerInjectionPoint(27);
    f26();
FuzzerInjectionPoint(28);
    v20.some(f13);
FuzzerInjectionPoint(29);
    return BigUint64Array;
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
f0();
FuzzerInjectionPoint(32);
f0();
FuzzerInjectionPoint(33);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(34);
f0();