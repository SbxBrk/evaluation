
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v13 = {

        ...5,

        m(a5, a6) {
FuzzerInjectionPoint(5);
            Math.sqrt(this);
FuzzerInjectionPoint(6);
            5 + -789003103;
FuzzerInjectionPoint(7);
            Math.ceil(5);
FuzzerInjectionPoint(8);
            return -7.625020707290407e+307;
FuzzerInjectionPoint(9);
        },

    };
FuzzerInjectionPoint(11);
    return v13;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v14 = f0();
FuzzerInjectionPoint(14);
const v15 = f0();
FuzzerInjectionPoint(15);
const v16 = f0();
FuzzerInjectionPoint(16);
function F17(a19, a20) {
FuzzerInjectionPoint(17);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(18);
    this.g = a20;
FuzzerInjectionPoint(19);
    this.b = v14;
FuzzerInjectionPoint(20);
    this.f = f0;
FuzzerInjectionPoint(21);
    this.g = a20;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
new F17(v14, v14);
FuzzerInjectionPoint(24);
new F17(v15, v15);
FuzzerInjectionPoint(25);
new F17(v14, v16);
FuzzerInjectionPoint(26);
new Uint16Array(5);
FuzzerInjectionPoint(27);
new Float32Array(2007);
FuzzerInjectionPoint(28);
new Uint8Array(4096);
FuzzerInjectionPoint(29);
-(-9007199254740991n);
FuzzerInjectionPoint(30);
const v36 = [-5.821274729682296e+307,-1000000000.0,-1000.0,-1000000.0,2.220446049250313e-16,-Infinity,1e-15,288.14106161941186,-6.754939118987451];
FuzzerInjectionPoint(31);
v36[1] = v36;
FuzzerInjectionPoint(32);
const v38 = new Date();
FuzzerInjectionPoint(33);
v38.setFullYear();
FuzzerInjectionPoint(34);
[-812.9303638267849,1.0,7.989092935093957e+307,0.29260865394460944,-50220.48381270631,3.0,608077.8737280802,158.20450778304985,1.7976931348623157e+308,412.5018681611525];
FuzzerInjectionPoint(35);
const v43 = [1.7976931348623157e+308,9.488988684526294,5.537810966329244e+307,368844.90314120543,-731588.0178214503,-2.2250738585072014e-308,1000000000.0,2.220446049250313e-16];
FuzzerInjectionPoint(36);
v43[6] = v43;
FuzzerInjectionPoint(37);
Symbol.toString = Symbol;
FuzzerInjectionPoint(38);
Symbol.for();
FuzzerInjectionPoint(39);
BigUint64Array[Symbol] = BigUint64Array;
FuzzerInjectionPoint(40);
const v56 = [];
FuzzerInjectionPoint(41);
function f57(a58) {
FuzzerInjectionPoint(42);
    const v59 = a58?.d;
FuzzerInjectionPoint(43);
    try { v59.m(); } catch (e) {}
FuzzerInjectionPoint(44);
    return v59;
FuzzerInjectionPoint(45);
}
FuzzerInjectionPoint(46);
v56.constructor = f57;
FuzzerInjectionPoint(47);
let v61;
FuzzerInjectionPoint(48);
try { v61 = v56.concat(); } catch (e) {}
FuzzerInjectionPoint(49);
try { v61.keys(); } catch (e) {}
FuzzerInjectionPoint(50);
!v61.includes();
FuzzerInjectionPoint(51);
[];
FuzzerInjectionPoint(52);
function f69(a70, a71, a72, a73) {
FuzzerInjectionPoint(53);
    return a73;
FuzzerInjectionPoint(54);
}
FuzzerInjectionPoint(55);
f69(2455);
FuzzerInjectionPoint(56);
function f75() {
FuzzerInjectionPoint(57);
    let v76 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(58);
    for (let v77 = 0; v77 < 5; v77++) {
FuzzerInjectionPoint(59);
        v77 | v77;
FuzzerInjectionPoint(60);
        v77++;
FuzzerInjectionPoint(61);
        v77 & v77;
FuzzerInjectionPoint(62);
        v76--;
FuzzerInjectionPoint(63);
        const v82 = v76 != v76;
FuzzerInjectionPoint(64);
        v82 || v82;
FuzzerInjectionPoint(65);
    }
FuzzerInjectionPoint(66);
    function f87(a88, a89, a90) {
FuzzerInjectionPoint(67);
    }
FuzzerInjectionPoint(68);
    undefined ?? undefined;
FuzzerInjectionPoint(69);
    return f75;
FuzzerInjectionPoint(70);
}
FuzzerInjectionPoint(71);
const v92 = f75();
FuzzerInjectionPoint(72);
v92.caller = v92;
FuzzerInjectionPoint(73);
f75();
FuzzerInjectionPoint(74);
%OptimizeMaglevOnNextCall(f75);
FuzzerInjectionPoint(75);
function f94() {
FuzzerInjectionPoint(76);
}
FuzzerInjectionPoint(77);
Object.defineProperty(f75, "constructor", { enumerable: true, get: f94 });
FuzzerInjectionPoint(78);
f75();