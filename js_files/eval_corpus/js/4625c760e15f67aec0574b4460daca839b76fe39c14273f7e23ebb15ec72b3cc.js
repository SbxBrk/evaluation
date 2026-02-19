
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = [1028528410n,-9007199254740991,-9007199254740991,1028528410n];
FuzzerInjectionPoint(2);
function f9(a10, a11, a12) {
FuzzerInjectionPoint(3);
    a12--;
FuzzerInjectionPoint(4);
    9007199254740992n != (a12 >>> a12);
FuzzerInjectionPoint(5);
    return { [2]: 268435456 };
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v17 = f9();
FuzzerInjectionPoint(8);
const v18 = f9();
FuzzerInjectionPoint(9);
%OptimizeMaglevOnNextCall(f9);
FuzzerInjectionPoint(10);
f9(268435456, v17, v18);
FuzzerInjectionPoint(11);
const v20 = [1028528410n];
FuzzerInjectionPoint(12);
const v21 = [7,9007199254740992n,-9007199254740991,-9007199254740991,5];
FuzzerInjectionPoint(13);
try { new v21(6n, 7, v6); } catch (e) {}
FuzzerInjectionPoint(14);
gc();
FuzzerInjectionPoint(15);
try { v6.sort(gc); } catch (e) {}
FuzzerInjectionPoint(16);
Object.defineProperty(v6, "c", { configurable: true, enumerable: true, get: gc });
FuzzerInjectionPoint(17);
[v20,v20,[v20,v6]];
FuzzerInjectionPoint(18);
[9007199254740992n,v20];
FuzzerInjectionPoint(19);
const v29 = /abc?/musg;
FuzzerInjectionPoint(20);
const v30 = /W/dsgi;
FuzzerInjectionPoint(21);
const v31 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(22);
function f32(a33, a34) {
FuzzerInjectionPoint(23);
    a34.a = a34;
FuzzerInjectionPoint(24);
    a34 == a33.flags;
FuzzerInjectionPoint(25);
    const v38 = ({ 105: a33, ...v30, __proto__: v30 })[105];
FuzzerInjectionPoint(26);
    const t25 = v38?.constructor;
FuzzerInjectionPoint(27);
    t25();
FuzzerInjectionPoint(28);
    function F41(a43, a44, a45) {
FuzzerInjectionPoint(29);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(30);
        a44.g = a44;
FuzzerInjectionPoint(31);
    }
FuzzerInjectionPoint(32);
    const v46 = new F41(v30, v30);
FuzzerInjectionPoint(33);
    const t32 = v46.constructor;
FuzzerInjectionPoint(34);
    new t32(v38, v38);
FuzzerInjectionPoint(35);
    return v31;
FuzzerInjectionPoint(36);
}
FuzzerInjectionPoint(37);
f32(v30, v30);
FuzzerInjectionPoint(38);
const v50 = v29.__proto__;
FuzzerInjectionPoint(39);
f32(v50, f32);
FuzzerInjectionPoint(40);
f32(v50, f32);
FuzzerInjectionPoint(41);
%OptimizeMaglevOnNextCall(f32);
FuzzerInjectionPoint(42);
f32(v31, v29);
FuzzerInjectionPoint(43);