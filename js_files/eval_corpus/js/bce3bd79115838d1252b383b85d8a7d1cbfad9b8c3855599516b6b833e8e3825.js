
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Uint8ClampedArray();
FuzzerInjectionPoint(2);
[536870889,55927156,8,-65536,-12,65537,65535];
FuzzerInjectionPoint(3);
const v8 = [257,1970,-62879,4294967296,1096426485,-268435456,-1224518361,65536,-56488,534971568];
FuzzerInjectionPoint(4);
const v11 = new Float32Array(255);
FuzzerInjectionPoint(5);
const v12 = [-1.7976931348623157e+308];
FuzzerInjectionPoint(6);
try { v12.keys(); } catch (e) {}
FuzzerInjectionPoint(7);
function f17(a18, a19) {
FuzzerInjectionPoint(8);
    const v20 = [4096,13,1024,129,1199911847,10,-11,9];
FuzzerInjectionPoint(9);
    const v21 = {};
FuzzerInjectionPoint(10);
    v21.e = v21;
FuzzerInjectionPoint(11);
    function f22(a23) {
FuzzerInjectionPoint(12);
        f17(1000);
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    Object.defineProperty(v21, "set", { configurable: true, enumerable: true, value: f22 });
FuzzerInjectionPoint(15);
    const v26 = [a19,[-2019327355,a19,f22,a19]];
FuzzerInjectionPoint(16);
    try { v26.reduceRight(true); } catch (e) {}
FuzzerInjectionPoint(17);
    try { ("number").blink(); } catch (e) {}
FuzzerInjectionPoint(18);
    const v31 = new Proxy(v20, v21);
FuzzerInjectionPoint(19);
    ("").fontsize(v11);
FuzzerInjectionPoint(20);
    const v34 = { h: true };
FuzzerInjectionPoint(21);
    function f35(a36, a37, a38) {
FuzzerInjectionPoint(22);
        const v41 = Array(43280);
FuzzerInjectionPoint(23);
        v41[a38] += 7;
FuzzerInjectionPoint(24);
        for (let v42 = 0; v42 < 32; v42++) {
FuzzerInjectionPoint(25);
            v8["p" + v42] = v42;
FuzzerInjectionPoint(26);
        }
FuzzerInjectionPoint(27);
        const v45 = { __proto__: v41 };
FuzzerInjectionPoint(28);
        return f35;
FuzzerInjectionPoint(29);
    }
FuzzerInjectionPoint(30);
    v31[4] = v31;
FuzzerInjectionPoint(31);
    Symbol.iterator;
FuzzerInjectionPoint(32);
}
FuzzerInjectionPoint(33);
try { f17(f17); } catch (e) {}
FuzzerInjectionPoint(34);