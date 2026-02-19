
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    /\11/msgiy;
FuzzerInjectionPoint(4);
    this.g = 65535;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v4 = new F0();
FuzzerInjectionPoint(7);
const v5 = new F0();
FuzzerInjectionPoint(8);
const v6 = new F0();
FuzzerInjectionPoint(9);
const v9 = new Uint8ClampedArray(478);
FuzzerInjectionPoint(10);
v9.join(v5);
FuzzerInjectionPoint(11);
function f11() {
FuzzerInjectionPoint(12);
    function f12(a13) {
FuzzerInjectionPoint(13);
        const v15 = ~6;
FuzzerInjectionPoint(14);
        function f16() {
FuzzerInjectionPoint(15);
            return f16;
FuzzerInjectionPoint(16);
        }
FuzzerInjectionPoint(17);
        f16.toString(v15).constructor;
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    f12(v6);
FuzzerInjectionPoint(20);
    function f20(a21, a22, a23) {
FuzzerInjectionPoint(21);
        a22 ?? a22;
FuzzerInjectionPoint(22);
        23588 / 23588;
FuzzerInjectionPoint(23);
        const v27 = f12 * 23588;
FuzzerInjectionPoint(24);
        const v28 = v27 ** v27;
FuzzerInjectionPoint(25);
        v28 + v28;
FuzzerInjectionPoint(26);
        return f12;
FuzzerInjectionPoint(27);
    }
FuzzerInjectionPoint(28);
    let v30;
FuzzerInjectionPoint(29);
    try { v30 = f20(f20, f12, f20); } catch (e) {}
FuzzerInjectionPoint(30);
    const v34 = new Uint8ClampedArray(4096);
FuzzerInjectionPoint(31);
    v34.indexOf(1281337352);
FuzzerInjectionPoint(32);
    try { new v30(v4); } catch (e) {}
FuzzerInjectionPoint(33);
    f20();
FuzzerInjectionPoint(34);
    return f11;
FuzzerInjectionPoint(35);
}
FuzzerInjectionPoint(36);
f11();
FuzzerInjectionPoint(37);
const v39 = f11();
FuzzerInjectionPoint(38);
function f40() {
FuzzerInjectionPoint(39);
    return { ["1000"]: "1000" };
FuzzerInjectionPoint(40);
}
FuzzerInjectionPoint(41);
const v43 = v39?.apply;
FuzzerInjectionPoint(42);
Uint8Array.bind(Uint8Array, Uint8Array).name;
FuzzerInjectionPoint(43);
try { new v43(f11, v6); } catch (e) {}
FuzzerInjectionPoint(44);
f11();
FuzzerInjectionPoint(45);
%OptimizeMaglevOnNextCall(f11);
FuzzerInjectionPoint(46);
f11();
FuzzerInjectionPoint(47);