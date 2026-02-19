
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
128 >>> 128;
FuzzerInjectionPoint(2);
128 % 128;
FuzzerInjectionPoint(3);
512 % 512;
FuzzerInjectionPoint(4);
[53711,65536];
FuzzerInjectionPoint(5);
([6,10,2072,12])[3];
FuzzerInjectionPoint(6);
[127];
FuzzerInjectionPoint(7);
-65537 - -65537;
FuzzerInjectionPoint(8);
-65537 === -65537;
FuzzerInjectionPoint(9);
function f18() {
FuzzerInjectionPoint(10);
    const v19 = [536870912,4];
FuzzerInjectionPoint(11);
    try { v19.unshift(4096n); } catch (e) {}
FuzzerInjectionPoint(12);
    let v21 = v19[1];
FuzzerInjectionPoint(13);
    v21 - v21;
FuzzerInjectionPoint(14);
    const v23 = v21--;
FuzzerInjectionPoint(15);
    v23 > v23;
FuzzerInjectionPoint(16);
    function F25() {
FuzzerInjectionPoint(17);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    function f27(a28) {
FuzzerInjectionPoint(20);
        return F25;
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    const v29 = [431779.9503099497,-1000.0,1.7976931348623157e+308,0.0,-5.825993659445466,2.0,-414904.2376400938,-475198.3239540403];
FuzzerInjectionPoint(23);
    v29[Symbol.toPrimitive] = f27;
FuzzerInjectionPoint(24);
    const v33 = /Jabc|def/mdsgy;
FuzzerInjectionPoint(25);
    const v34 = /a(?!bbb|bb)c*/vgiy;
FuzzerInjectionPoint(26);
    function f35() {
FuzzerInjectionPoint(27);
        return f27;
FuzzerInjectionPoint(28);
    }
FuzzerInjectionPoint(29);
    function f36(a37) {
FuzzerInjectionPoint(30);
        return v29;
FuzzerInjectionPoint(31);
    }
FuzzerInjectionPoint(32);
    Object.defineProperty(v34, "g", { configurable: true, get: f35, set: f36 });
FuzzerInjectionPoint(33);
    const v49 = {

        m(a39, a40, a41) {
FuzzerInjectionPoint(35);
            a39.b = a39;
FuzzerInjectionPoint(36);
            const v42 = a40?.g;
FuzzerInjectionPoint(37);
            try { new v42(v34); } catch (e) {}
FuzzerInjectionPoint(38);
            a41.prototype;
FuzzerInjectionPoint(39);
            function f45() {
FuzzerInjectionPoint(40);
                return f35;
FuzzerInjectionPoint(41);
            }
FuzzerInjectionPoint(42);
            function f46(a47) {
FuzzerInjectionPoint(43);
                return this;
FuzzerInjectionPoint(44);
            }
FuzzerInjectionPoint(45);
            f46.g = f46;
FuzzerInjectionPoint(46);
            Object.defineProperty(a40, "g", { enumerable: true, get: f45, set: f46 });
FuzzerInjectionPoint(47);
            new a41(v29, v29);
FuzzerInjectionPoint(48);
            return v29;
FuzzerInjectionPoint(49);
        },

    };
FuzzerInjectionPoint(51);
    let v50;
FuzzerInjectionPoint(52);
    try { v50 = v49.m(v33, v34, Date); } catch (e) {}
FuzzerInjectionPoint(53);
    v50 ?? v50;
FuzzerInjectionPoint(54);
    const v52 = v21 % v21;
FuzzerInjectionPoint(55);
    v52 ^ v52;
FuzzerInjectionPoint(56);
    return f18;
FuzzerInjectionPoint(57);
}
FuzzerInjectionPoint(58);
f18();
FuzzerInjectionPoint(59);
const v55 = f18();
FuzzerInjectionPoint(60);
v55.e = v55;
FuzzerInjectionPoint(61);
%OptimizeMaglevOnNextCall(f18);
FuzzerInjectionPoint(62);
const v56 = f18();
FuzzerInjectionPoint(63);
v56.d = v56;