
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
const v1 = f0();
FuzzerInjectionPoint(4);
128 >>> 128;
FuzzerInjectionPoint(5);
128 % 128;
FuzzerInjectionPoint(6);
512 % 512;
FuzzerInjectionPoint(7);
[53711,65536];
FuzzerInjectionPoint(8);
const v10 = [6,10,2072,12];
FuzzerInjectionPoint(9);
v10 >> v10;
FuzzerInjectionPoint(10);
const v12 = [127];
FuzzerInjectionPoint(11);
class C15 {

}
FuzzerInjectionPoint(13);
function f17() {
FuzzerInjectionPoint(14);
    const v18 = [536870912,4];
FuzzerInjectionPoint(15);
    const v19 = v18.unshift();
FuzzerInjectionPoint(16);
    let v20 = v18[1];
FuzzerInjectionPoint(17);
    v20 % v20;
FuzzerInjectionPoint(18);
    const v22 = v20 - v20;
FuzzerInjectionPoint(19);
    v22 >>> v22;
FuzzerInjectionPoint(20);
    const v24 = v20--;
FuzzerInjectionPoint(21);
    v24 > v24;
FuzzerInjectionPoint(22);
    function F26() {
FuzzerInjectionPoint(23);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(24);
    }
FuzzerInjectionPoint(25);
    F26.arguments = F26;
FuzzerInjectionPoint(26);
    function f28(a29) {
FuzzerInjectionPoint(27);
        a29();
FuzzerInjectionPoint(28);
        return F26;
FuzzerInjectionPoint(29);
    }
FuzzerInjectionPoint(30);
    const v31 = [431779.9503099497,-1000.0,1.7976931348623157e+308,0.0,-5.825993659445466,2.0,-414904.2376400938,-475198.3239540403];
FuzzerInjectionPoint(31);
    Symbol.for(Symbol.description);
FuzzerInjectionPoint(32);
    v31[Symbol] = f28;
FuzzerInjectionPoint(33);
    const v37 = /Jabc|def/mdsgy;
FuzzerInjectionPoint(34);
    const v38 = /a(?!bbb|bb)c*/vgiy;
FuzzerInjectionPoint(35);
    function f39() {
FuzzerInjectionPoint(36);
        return f28;
FuzzerInjectionPoint(37);
    }
FuzzerInjectionPoint(38);
    f39.length;
FuzzerInjectionPoint(39);
    function f41(a42) {
FuzzerInjectionPoint(40);
    }
FuzzerInjectionPoint(41);
    Object.defineProperty(v38, "g", { configurable: true, get: f39, set: f41 });
FuzzerInjectionPoint(42);
    const v48 = {

        m(a44, a45, a46) {
FuzzerInjectionPoint(44);
            v38();
FuzzerInjectionPoint(45);
        },

    };
FuzzerInjectionPoint(47);
    try { v48.toString(); } catch (e) {}
FuzzerInjectionPoint(48);
    try { v31.toSpliced(128, 1581, v38, Symbol, f17, Symbol); } catch (e) {}
FuzzerInjectionPoint(49);
    C15[v12] = v1;
FuzzerInjectionPoint(50);
    try { v19(); } catch (e) {}
FuzzerInjectionPoint(51);
    let v52;
FuzzerInjectionPoint(52);
    try { v52 = v48.m(v37); } catch (e) {}
FuzzerInjectionPoint(53);
    const v53 = v52 ?? v52;
FuzzerInjectionPoint(54);
    v53 ?? v53;
FuzzerInjectionPoint(55);
    const v55 = v20 % v20;
FuzzerInjectionPoint(56);
    v55 ^ v55;
FuzzerInjectionPoint(57);
    let v58 = 127;
FuzzerInjectionPoint(58);
    Math.tan();
FuzzerInjectionPoint(59);
    v58++;
FuzzerInjectionPoint(60);
    return f17;
FuzzerInjectionPoint(61);
}
FuzzerInjectionPoint(62);
f17();
FuzzerInjectionPoint(63);
const v62 = f17();
FuzzerInjectionPoint(64);
v62.e = v62;
FuzzerInjectionPoint(65);
%OptimizeMaglevOnNextCall(f17);
FuzzerInjectionPoint(66);
f17();