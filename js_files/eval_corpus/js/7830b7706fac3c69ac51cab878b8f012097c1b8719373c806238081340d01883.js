
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-455.42421195048814];
FuzzerInjectionPoint(2);
Uint8ClampedArray.name = Uint8ClampedArray;
FuzzerInjectionPoint(3);
new Uint8ClampedArray(7);
FuzzerInjectionPoint(4);
new BigUint64Array(1024);
FuzzerInjectionPoint(5);
2527 >>> 2527;
FuzzerInjectionPoint(6);
new Int8Array(2527);
FuzzerInjectionPoint(7);
new Int8Array();
FuzzerInjectionPoint(8);
const v25 = new BigUint64Array();
FuzzerInjectionPoint(9);
v25.entries();
FuzzerInjectionPoint(10);
const v31 = new BigUint64Array(3916);
FuzzerInjectionPoint(11);
function f32(a33, a34, a35) {
FuzzerInjectionPoint(12);
    a33 ?? a33;
FuzzerInjectionPoint(13);
    a35 ?? a35;
FuzzerInjectionPoint(14);
    const v38 = a34 ?? a34;
FuzzerInjectionPoint(15);
    v38 ?? v38;
FuzzerInjectionPoint(16);
    ~v31[185];
FuzzerInjectionPoint(17);
    function f43(a44, a45, a46) {
FuzzerInjectionPoint(18);
        const v47 = { ...f43, h: a45, e: 10 };
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    const v48 = f43?.bind;
FuzzerInjectionPoint(21);
    try { v48(Uint8ClampedArray); } catch (e) {}
FuzzerInjectionPoint(22);
    let v50 = 1024;
FuzzerInjectionPoint(23);
    v50--;
FuzzerInjectionPoint(24);
    Uint16Array.length;
FuzzerInjectionPoint(25);
    function f54(a55) {
FuzzerInjectionPoint(26);
        return v50;
FuzzerInjectionPoint(27);
    }
FuzzerInjectionPoint(28);
    Uint16Array.toString = f54;
FuzzerInjectionPoint(29);
    const v56 = a35 ?? a35;
FuzzerInjectionPoint(30);
    v56 ?? v56;
FuzzerInjectionPoint(31);
    class C59 {

        static [512] = 16;

        128;

    }
FuzzerInjectionPoint(35);
    const v64 = {

        [a33](a61, a62) {
FuzzerInjectionPoint(37);
            try { this.undefined(v1, Uint8ClampedArray); } catch (e) {}
FuzzerInjectionPoint(38);
        },

    };
FuzzerInjectionPoint(40);
    try { v64.undefined(Map, v25); } catch (e) {}
FuzzerInjectionPoint(41);
}
FuzzerInjectionPoint(42);
f32();
FuzzerInjectionPoint(43);
f32();
FuzzerInjectionPoint(44);
%OptimizeFunctionOnNextCall(f32);
FuzzerInjectionPoint(45);
f32();