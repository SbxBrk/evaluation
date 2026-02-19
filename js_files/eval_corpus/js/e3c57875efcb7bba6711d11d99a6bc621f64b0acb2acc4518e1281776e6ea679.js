
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Set();
FuzzerInjectionPoint(2);
BigInt64Array.g = BigInt64Array;
FuzzerInjectionPoint(3);
function f4(a5, a6) {
FuzzerInjectionPoint(4);
    function F7() {
FuzzerInjectionPoint(5);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    class C9 {

        n(a11, a12) {
FuzzerInjectionPoint(9);
            this instanceof a12.__proto__;
FuzzerInjectionPoint(10);
        }

    }
FuzzerInjectionPoint(12);
    const v15 = new C9();
FuzzerInjectionPoint(13);
    let v16;
FuzzerInjectionPoint(14);
    try { v16 = v15.n(F7, F7); } catch (e) {}
FuzzerInjectionPoint(15);
    return v16;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v17 = new BigInt64Array(4055);
FuzzerInjectionPoint(18);
for (let [i24, i25] = (() => {
FuzzerInjectionPoint(19);
        10 % 10;
FuzzerInjectionPoint(20);
        return [0, 10];
FuzzerInjectionPoint(21);
    })();

    (() => {
FuzzerInjectionPoint(23);
        i24 >>> i24;
FuzzerInjectionPoint(24);
        const v27 = i25 !== 6;
FuzzerInjectionPoint(25);
        const v28 = i24 !== i24;
FuzzerInjectionPoint(26);
        !v28;
FuzzerInjectionPoint(27);
        v28 && v27;
FuzzerInjectionPoint(28);
        return i24;
FuzzerInjectionPoint(29);
    })();

    ) {
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
new Uint8Array(639);
FuzzerInjectionPoint(33);
const v38 = new Int32Array(1292);
FuzzerInjectionPoint(34);
function f39() {
FuzzerInjectionPoint(35);
}
FuzzerInjectionPoint(36);
const v41 = {};
FuzzerInjectionPoint(37);
v41.d = v41;
FuzzerInjectionPoint(38);
v41.f = Set;
FuzzerInjectionPoint(39);
const v42 = {};
FuzzerInjectionPoint(40);
v42.h = v42;
FuzzerInjectionPoint(41);
v42.f = f39;
FuzzerInjectionPoint(42);
v42.h = BigInt64Array;
FuzzerInjectionPoint(43);
const v43 = {};
FuzzerInjectionPoint(44);
v43.f = f39;
FuzzerInjectionPoint(45);
v43.h = BigInt64Array;
FuzzerInjectionPoint(46);
v43.g = v17;
FuzzerInjectionPoint(47);
const v44 = {};
FuzzerInjectionPoint(48);
v44.h = v44;
FuzzerInjectionPoint(49);
v44.e = f39;
FuzzerInjectionPoint(50);
v44.h = BigInt64Array;
FuzzerInjectionPoint(51);
v44.g = 4055;
FuzzerInjectionPoint(52);
function f45() {
FuzzerInjectionPoint(53);
    function f46(a47) {
FuzzerInjectionPoint(54);
    }
FuzzerInjectionPoint(55);
    const v50 = Array(v38.length).forEach(Array);
FuzzerInjectionPoint(56);
    v50 ?? v50;
FuzzerInjectionPoint(57);
}
FuzzerInjectionPoint(58);
try { new f45(); } catch (e) {}
FuzzerInjectionPoint(59);
f45(f45, f45(), Uint8Array);
FuzzerInjectionPoint(60);
%OptimizeMaglevOnNextCall(f45);
FuzzerInjectionPoint(61);
f45();