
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
    return {};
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
let v21 = [7,9007199254740992n,-9007199254740991,-9007199254740991,5];
FuzzerInjectionPoint(13);
let v22;
FuzzerInjectionPoint(14);
try { v22 = new v21(6n, 7, v6); } catch (e) {}
FuzzerInjectionPoint(15);
gc();
FuzzerInjectionPoint(16);
try { v6.sort(gc); } catch (e) {}
FuzzerInjectionPoint(17);
Object.defineProperty(v6, "c", { configurable: true, enumerable: true, get: gc });
FuzzerInjectionPoint(18);
const v26 = [v20,v6];
FuzzerInjectionPoint(19);
[] = v21;
FuzzerInjectionPoint(20);
v22 = f9;
FuzzerInjectionPoint(21);
f9(gc, 1028528410n, v17);
FuzzerInjectionPoint(22);
[v20,v20,v26];
FuzzerInjectionPoint(23);
[9007199254740992n,v20];
FuzzerInjectionPoint(24);
const v30 = /abc?/musg;
FuzzerInjectionPoint(25);
const v31 = /W/dsgi;
FuzzerInjectionPoint(26);
const v32 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(27);
function f33(a34, a35) {
FuzzerInjectionPoint(28);
    a35.a = a35;
FuzzerInjectionPoint(29);
    const v36 = a34.flags;
FuzzerInjectionPoint(30);
    v21 >>= a35;
FuzzerInjectionPoint(31);
    new Int16Array(128);
FuzzerInjectionPoint(32);
    new Int32Array(30);
FuzzerInjectionPoint(33);
    new Int16Array(4);
FuzzerInjectionPoint(34);
    a35 == v36;
FuzzerInjectionPoint(35);
    const v48 = ({ 105: a34, ...v31, __proto__: v31 })[105];
FuzzerInjectionPoint(36);
    const t35 = v48?.constructor;
FuzzerInjectionPoint(37);
    t35();
FuzzerInjectionPoint(38);
    function F51(a53, a54, a55) {
FuzzerInjectionPoint(39);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(40);
        a54.g = a54;
FuzzerInjectionPoint(41);
    }
FuzzerInjectionPoint(42);
    const v56 = new F51(v31, v31);
FuzzerInjectionPoint(43);
    const t42 = v56.constructor;
FuzzerInjectionPoint(44);
    new t42(v48, v48);
FuzzerInjectionPoint(45);
    return v32;
FuzzerInjectionPoint(46);
}
FuzzerInjectionPoint(47);
f33(v31, v31);
FuzzerInjectionPoint(48);
const v60 = v30.__proto__;
FuzzerInjectionPoint(49);
f33(v60, f33);
FuzzerInjectionPoint(50);
f33(v60, f33);
FuzzerInjectionPoint(51);
%OptimizeMaglevOnNextCall(f33);
FuzzerInjectionPoint(52);
f33(v32, v30);
FuzzerInjectionPoint(53);