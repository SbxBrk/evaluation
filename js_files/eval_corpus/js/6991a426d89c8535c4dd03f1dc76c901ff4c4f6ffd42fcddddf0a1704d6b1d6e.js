
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C3 extends F0 {

}
FuzzerInjectionPoint(6);
const v5 = [6,10,2072,12];
FuzzerInjectionPoint(7);
let v7 = -65537 === -65537;
FuzzerInjectionPoint(8);
function f8() {
FuzzerInjectionPoint(9);
    const v9 = [536870912,4];
FuzzerInjectionPoint(10);
    let v10;
FuzzerInjectionPoint(11);
    try { v10 = v9.unshift(); } catch (e) {}
FuzzerInjectionPoint(12);
    const v11 = v9[1];
FuzzerInjectionPoint(13);
    new Float32Array([9.985332237586753]);
FuzzerInjectionPoint(14);
    function f15() {
FuzzerInjectionPoint(15);
        return f15;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    v11 - v11;
FuzzerInjectionPoint(18);
    const v17 = v7--;
FuzzerInjectionPoint(19);
    v17 > v17;
FuzzerInjectionPoint(20);
    function f19(a20) {
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    const v21 = [431779.9503099497,-1000.0,1.7976931348623157e+308,0.0,-5.825993659445466,2.0,-414904.2376400938,-475198.3239540403];
FuzzerInjectionPoint(23);
    v21[Symbol] = f19;
FuzzerInjectionPoint(24);
    const v24 = /Jabc|def/mdsgy;
FuzzerInjectionPoint(25);
    const v25 = /a(?!bbb|bb)c*/vgiy;
FuzzerInjectionPoint(26);
    function f26() {
FuzzerInjectionPoint(27);
        return f19;
FuzzerInjectionPoint(28);
    }
FuzzerInjectionPoint(29);
    function f27(a28) {
FuzzerInjectionPoint(30);
    }
FuzzerInjectionPoint(31);
    Object.defineProperty(v25, "g", { configurable: true, get: f26, set: f27 });
FuzzerInjectionPoint(32);
    const v36 = {

        m(a30, a31, a32) {
FuzzerInjectionPoint(34);
            a30.b = a30;
FuzzerInjectionPoint(35);
            function f33(a34) {
FuzzerInjectionPoint(36);
                return Date;
FuzzerInjectionPoint(37);
            }
FuzzerInjectionPoint(38);
            Object.defineProperty(f33, "g", { writable: true, configurable: true, value: v10 });
FuzzerInjectionPoint(39);
            a32(v21);
FuzzerInjectionPoint(40);
            return a30;
FuzzerInjectionPoint(41);
        },

    };
FuzzerInjectionPoint(43);
    v36.m(v24, v25, Date);
FuzzerInjectionPoint(44);
    256 ^ (v5 % v11);
FuzzerInjectionPoint(45);
    return f8;
FuzzerInjectionPoint(46);
}
FuzzerInjectionPoint(47);
f8();
FuzzerInjectionPoint(48);
f8();
FuzzerInjectionPoint(49);
%OptimizeMaglevOnNextCall(f8);
FuzzerInjectionPoint(50);
f8();