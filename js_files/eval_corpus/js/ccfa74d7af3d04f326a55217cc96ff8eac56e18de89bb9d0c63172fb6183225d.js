
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v3;
FuzzerInjectionPoint(2);
try { v3 = Uint8ClampedArray.toLocaleString(Int8Array, Float32Array, Uint8ClampedArray, Uint8ClampedArray, Uint8ClampedArray); } catch (e) {}
FuzzerInjectionPoint(3);
const v4 = [449.38450831539944,-1000000000.0,59.53626402819964,3.0,-1e-15,209053.91153648333];
FuzzerInjectionPoint(4);
let v5 = 1;
FuzzerInjectionPoint(5);
const v6 = v5--;
FuzzerInjectionPoint(6);
function f8() {
FuzzerInjectionPoint(7);
    let v9 = -663532.7850352083;
FuzzerInjectionPoint(8);
    const v10 = v9++;
FuzzerInjectionPoint(9);
    const v11 = -v9;
FuzzerInjectionPoint(10);
    const v12 = v11 !== v11;
FuzzerInjectionPoint(11);
    const v22 = {

        3735770665: v9,

        set a(a14) {
FuzzerInjectionPoint(14);
        },

        n(a16, a17, a18, a19) {
FuzzerInjectionPoint(16);
            return v4.splice(v11);
FuzzerInjectionPoint(17);
        },

        [v5]: 8,

        ...Uint8ClampedArray,

        d: v6,

        127: Int8Array,

        h: Float32Array,

        get a() {
FuzzerInjectionPoint(24);
            return this;
FuzzerInjectionPoint(25);
        },

    };
FuzzerInjectionPoint(27);
    const v23 = v22.a;
FuzzerInjectionPoint(28);
    function F24(a26, a27) {
FuzzerInjectionPoint(29);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(30);
        this.b = a26;
FuzzerInjectionPoint(31);
        this.f = v10;
FuzzerInjectionPoint(32);
        this.c = a26;
FuzzerInjectionPoint(33);
    }
FuzzerInjectionPoint(34);
    new F24(v10, v5);
FuzzerInjectionPoint(35);
    new F24(v12);
FuzzerInjectionPoint(36);
    new F24(v3);
FuzzerInjectionPoint(37);
    v23 ?? v23;
FuzzerInjectionPoint(38);
    return v22;
FuzzerInjectionPoint(39);
}
FuzzerInjectionPoint(40);
f8();
FuzzerInjectionPoint(41);
f8();
FuzzerInjectionPoint(42);
%OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(43);
f8();