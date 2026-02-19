
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[33769,16,4294967295,-8,650407794,1442394807,-4294967295,11];
FuzzerInjectionPoint(2);
[441987709];
FuzzerInjectionPoint(3);
const v11 = [-27907,-34303,-14,2,-573438104,-41580,9007199254740991,-268435456,1,65537];
FuzzerInjectionPoint(4);
const v13 = [1955];
FuzzerInjectionPoint(5);
function F14(a16, a17) {
FuzzerInjectionPoint(6);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
    try {
FuzzerInjectionPoint(8);
    const t0 = 1502486311;
FuzzerInjectionPoint(9);
    t0(a17, 52859, 1024, a16, a16);
FuzzerInjectionPoint(10);
    } catch (e) {}
FuzzerInjectionPoint(11);
    a17.length;
FuzzerInjectionPoint(12);
    try { v11.findLastIndex(a17, this); } catch (e) {}
FuzzerInjectionPoint(13);
    return this;
FuzzerInjectionPoint(14);
    gc({});
FuzzerInjectionPoint(15);
    const v33 = {

        [this](a28, a29, a30, a31) {
FuzzerInjectionPoint(17);
            a30.unshift(a31);
FuzzerInjectionPoint(18);
        },

    };
FuzzerInjectionPoint(20);
    v33.e(v13, 52859, v13, v33);
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
const v35 = new F14(1955, 1955);
FuzzerInjectionPoint(23);
const v36 = v35.constructor;
FuzzerInjectionPoint(24);
const v37 = new v36(F14, v36, 1955);
FuzzerInjectionPoint(25);
const v38 = v37.constructor;
FuzzerInjectionPoint(26);
new v38(1955, F14, v13, v37, v38);
FuzzerInjectionPoint(27);
function f40() {
FuzzerInjectionPoint(28);
    const v44 = new Uint32Array(16);
FuzzerInjectionPoint(29);
    v44[1] ^= 65535;
FuzzerInjectionPoint(30);
    for (let i47 = (() => {
FuzzerInjectionPoint(31);
            const v45 = {};
FuzzerInjectionPoint(32);
            return 0;
FuzzerInjectionPoint(33);
        })();

        i47 < 8;

        i47++) {
FuzzerInjectionPoint(36);
        v44[i47] = i47;
FuzzerInjectionPoint(37);
    }
FuzzerInjectionPoint(38);
    return f40;
FuzzerInjectionPoint(39);
}
FuzzerInjectionPoint(40);
f40();
FuzzerInjectionPoint(41);
f40();
FuzzerInjectionPoint(42);
%OptimizeMaglevOnNextCall(f40);
FuzzerInjectionPoint(43);
f40();