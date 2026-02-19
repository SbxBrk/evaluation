
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new WeakSet();
FuzzerInjectionPoint(2);
new BigInt64Array(2447);
FuzzerInjectionPoint(3);
new Uint8Array(10);
FuzzerInjectionPoint(4);
new Float64Array(512);
FuzzerInjectionPoint(5);
new Uint8Array(198);
FuzzerInjectionPoint(6);
new Int16Array(9);
FuzzerInjectionPoint(7);
new Int32Array(1158);
FuzzerInjectionPoint(8);
128 >>> 128;
FuzzerInjectionPoint(9);
512 % 512;
FuzzerInjectionPoint(10);
[53711,65536];
FuzzerInjectionPoint(11);
([6,10,2072,12])[3];
FuzzerInjectionPoint(12);
[127];
FuzzerInjectionPoint(13);
function f36() {
FuzzerInjectionPoint(14);
    let v38 = ([536870912,4])[1];
FuzzerInjectionPoint(15);
    v38 - v38;
FuzzerInjectionPoint(16);
    v38--;
FuzzerInjectionPoint(17);
    function F41() {
FuzzerInjectionPoint(18);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    function f43(a44) {
FuzzerInjectionPoint(21);
        return F41;
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
    const v45 = [431779.9503099497,-1000.0,1.7976931348623157e+308,0.0,-5.825993659445466,2.0,-414904.2376400938,-475198.3239540403];
FuzzerInjectionPoint(24);
    /Jabc|def/mdsgy;
FuzzerInjectionPoint(25);
    const v48 = /a(?!bbb|bb)c*/vgiy;
FuzzerInjectionPoint(26);
    function f49() {
FuzzerInjectionPoint(27);
        return f43;
FuzzerInjectionPoint(28);
    }
FuzzerInjectionPoint(29);
    function f50(a51) {
FuzzerInjectionPoint(30);
        return v45;
FuzzerInjectionPoint(31);
    }
FuzzerInjectionPoint(32);
    Object.defineProperty(v48, "g", { configurable: true, get: f49, set: f50 });
FuzzerInjectionPoint(33);
    const v62 = {

        m(a53, a54, a55) {
FuzzerInjectionPoint(35);
            a53.b = a53;
FuzzerInjectionPoint(36);
            const v56 = a54.g;
FuzzerInjectionPoint(37);
            new v56(v48);
FuzzerInjectionPoint(38);
            a55.prototype;
FuzzerInjectionPoint(39);
            function f59() {
FuzzerInjectionPoint(40);
                return f49;
FuzzerInjectionPoint(41);
            }
FuzzerInjectionPoint(42);
            function f60(a61) {
FuzzerInjectionPoint(43);
                return this;
FuzzerInjectionPoint(44);
            }
FuzzerInjectionPoint(45);
            f60.g = v56;
FuzzerInjectionPoint(46);
        },

    };
FuzzerInjectionPoint(48);
    const v63 = v38 % v38;
FuzzerInjectionPoint(49);
    v63 ^ v63;
FuzzerInjectionPoint(50);
    return f36;
FuzzerInjectionPoint(51);
}
FuzzerInjectionPoint(52);
Object.defineProperty(f36, "d", { writable: true, enumerable: true, value: 65536 });
FuzzerInjectionPoint(53);
f36();
FuzzerInjectionPoint(54);
const v66 = f36();
FuzzerInjectionPoint(55);
v66.d = 65536;
FuzzerInjectionPoint(56);
v66.e = v66;
FuzzerInjectionPoint(57);
%OptimizeMaglevOnNextCall(f36);
FuzzerInjectionPoint(58);
const v67 = f36();
FuzzerInjectionPoint(59);
v67.d = v67;