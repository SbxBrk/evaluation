
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v16 = {

        valueOf(a5, a6) {
FuzzerInjectionPoint(4);
            let {"a":v8,"d":v9,"h":v10,...v11} = a5;
FuzzerInjectionPoint(5);
            return this;
FuzzerInjectionPoint(6);
        },

        d: 1000.0,

        h: NaN,

        get b() {
FuzzerInjectionPoint(10);
            const v14 = this[10];
FuzzerInjectionPoint(11);
            eval(v14, 4.0, v14, v14, v14);
FuzzerInjectionPoint(12);
            return 1000.0;
FuzzerInjectionPoint(13);
        },

    };
FuzzerInjectionPoint(15);
    return v16;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
function f17(a18, a19) {
FuzzerInjectionPoint(18);
    try { a19.call(a19); } catch (e) {}
FuzzerInjectionPoint(19);
    try {
FuzzerInjectionPoint(20);
    } catch(e21) {
FuzzerInjectionPoint(21);
        Uint8ClampedArray - -5.0;
FuzzerInjectionPoint(22);
    } finally {
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
    return a18;
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
f17(f17, f17);
FuzzerInjectionPoint(27);
%OptimizeFunctionOnNextCall(f17);
FuzzerInjectionPoint(28);
f0();
FuzzerInjectionPoint(29);
f0();
FuzzerInjectionPoint(30);
f0();
FuzzerInjectionPoint(31);
22049 / 22049;
FuzzerInjectionPoint(32);
let v33 = 1000;
FuzzerInjectionPoint(33);
v33++;
FuzzerInjectionPoint(34);
const v37 = new ArrayBuffer(0, ArrayBuffer);
FuzzerInjectionPoint(35);
const v38 = v37.slice;
FuzzerInjectionPoint(36);
try { v38.bind(f17); } catch (e) {}
FuzzerInjectionPoint(37);
try { v38.call(0); } catch (e) {}
FuzzerInjectionPoint(38);
const v42 = new Int32Array(v33);
FuzzerInjectionPoint(39);
const v43 = v42?.constructor;
FuzzerInjectionPoint(40);
try { new v43(ArrayBuffer, v37, v42); } catch (e) {}
FuzzerInjectionPoint(41);
new Int8Array(1);
FuzzerInjectionPoint(42);
(4294967295).Error;
FuzzerInjectionPoint(43);
function f49() {
FuzzerInjectionPoint(44);
    typeof {} === "function";
FuzzerInjectionPoint(45);
    return "function";
FuzzerInjectionPoint(46);
}
FuzzerInjectionPoint(47);
%OptimizeMaglevOnNextCall(f49);
FuzzerInjectionPoint(48);
241 - 241;
FuzzerInjectionPoint(49);
try { new Int32Array(f17, 22049, f17); } catch (e) {}
FuzzerInjectionPoint(50);
new Int32Array(241);
FuzzerInjectionPoint(51);
let v60;
FuzzerInjectionPoint(52);
try { v60 = WeakMap(); } catch (e) {}
FuzzerInjectionPoint(53);
v60 ?? v60;
FuzzerInjectionPoint(54);
const v65 = Math.asinh(512);
FuzzerInjectionPoint(55);
v65 * v65;
FuzzerInjectionPoint(56);
try { constructor(); } catch (e) {}
FuzzerInjectionPoint(57);
const v71 = constructor().Intl;
FuzzerInjectionPoint(58);
const v72 = v71?.RelativeTimeFormat;
FuzzerInjectionPoint(59);
try { new v72(); } catch (e) {}
FuzzerInjectionPoint(60);
const v74 = v71.ListFormat;
FuzzerInjectionPoint(61);
try { v74.apply(WeakMap, 4294967295); } catch (e) {}
FuzzerInjectionPoint(62);
const v77 = this.d8.debugger;
FuzzerInjectionPoint(63);
try { v77.disable(); } catch (e) {}
FuzzerInjectionPoint(64);
v77.enable(v60, v60, v77, v77);