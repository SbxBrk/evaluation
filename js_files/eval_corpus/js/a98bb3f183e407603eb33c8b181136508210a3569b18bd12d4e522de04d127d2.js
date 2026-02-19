
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Uint8ClampedArray();
FuzzerInjectionPoint(2);
const v5 = new BigInt64Array();
FuzzerInjectionPoint(3);
function f6() {
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function F7(a9, a10) {
FuzzerInjectionPoint(6);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
function f11(a12, a13) {
FuzzerInjectionPoint(9);
    const v14 = {};
FuzzerInjectionPoint(10);
    v14.c = v5;
FuzzerInjectionPoint(11);
    v14.a = BigInt64Array;
FuzzerInjectionPoint(12);
    const v15 = [-2106628158,0,-1013819009,1328679272,6,-2,2147483648,-50134,-17205,-206592434];
FuzzerInjectionPoint(13);
    function F16(a18, a19, a20) {
FuzzerInjectionPoint(14);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(15);
        function f21() {
FuzzerInjectionPoint(16);
            return v15;
FuzzerInjectionPoint(17);
        }
FuzzerInjectionPoint(18);
        function f22(a23) {
FuzzerInjectionPoint(19);
            for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(20);
                Float32Array.prototype;
FuzzerInjectionPoint(21);
            }
FuzzerInjectionPoint(22);
        }
FuzzerInjectionPoint(23);
        Object.defineProperty(this, "a", { configurable: true, enumerable: true, get: f21, set: f22 });
FuzzerInjectionPoint(24);
        this.a = a18;
FuzzerInjectionPoint(25);
    }
FuzzerInjectionPoint(26);
    const v27 = Array();
FuzzerInjectionPoint(27);
    v27[Symbol.isConcatSpreadable] = v5;
FuzzerInjectionPoint(28);
    const v39 = {

        get f() {
FuzzerInjectionPoint(30);
        },

        [256]: 1713,

        toString(a32, a33) {
FuzzerInjectionPoint(33);
            return this;
FuzzerInjectionPoint(34);
        },

        __proto__: v27,

        set d(a35) {
FuzzerInjectionPoint(37);
        },

        get a() {
FuzzerInjectionPoint(39);
            return [[],v14];
FuzzerInjectionPoint(40);
        },

    };
FuzzerInjectionPoint(42);
    v39.concat(v27);
FuzzerInjectionPoint(43);
    return Array;
FuzzerInjectionPoint(44);
}
FuzzerInjectionPoint(45);
f11();
FuzzerInjectionPoint(46);
Symbol[Symbol] = Symbol;
FuzzerInjectionPoint(47);
for (let v43 = 0; v43 < 5; v43++) {
FuzzerInjectionPoint(48);
}
FuzzerInjectionPoint(49);
let v45 = undefined;
FuzzerInjectionPoint(50);
const v47 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(51);
for (let v48 = 0; v48 < 5; v48++) {
FuzzerInjectionPoint(52);
    v47[v48];
FuzzerInjectionPoint(53);
    [];
FuzzerInjectionPoint(54);
}
FuzzerInjectionPoint(55);
v45 = v47;
FuzzerInjectionPoint(56);
f11();
FuzzerInjectionPoint(57);
f11();
FuzzerInjectionPoint(58);
%OptimizeMaglevOnNextCall(f11);
FuzzerInjectionPoint(59);
f11();