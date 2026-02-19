
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = -1n;
FuzzerInjectionPoint(2);
function f3(a4, a5) {
FuzzerInjectionPoint(3);
    const v11 = {

        toString(a7) {
FuzzerInjectionPoint(5);
            this.__proto__ = this;
FuzzerInjectionPoint(6);
            v0 = a5;
FuzzerInjectionPoint(7);
            const v8 = %WasmStruct();
FuzzerInjectionPoint(8);
            try {
FuzzerInjectionPoint(9);
                super.setUTCMinutes(65537n, 65537n);
FuzzerInjectionPoint(10);
            } catch(e10) {
FuzzerInjectionPoint(11);
            }
FuzzerInjectionPoint(12);
            return a5;
FuzzerInjectionPoint(13);
        },

        a: 255n,

    };
FuzzerInjectionPoint(16);
    return v11;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f3(255n, v0);
FuzzerInjectionPoint(19);
new Uint8ClampedArray(2);
FuzzerInjectionPoint(20);
const v18 = new BigInt64Array(4);
FuzzerInjectionPoint(21);
try { Int32Array.from(v18); } catch (e) {}
FuzzerInjectionPoint(22);
f3(255n, 255n);
FuzzerInjectionPoint(23);
f3(65537n, 65537n);
FuzzerInjectionPoint(24);
new Float32Array(4096);
FuzzerInjectionPoint(25);
new Uint32Array(1649);
FuzzerInjectionPoint(26);
new Int8Array(2248);
FuzzerInjectionPoint(27);
function f37() {
FuzzerInjectionPoint(28);
    const v38 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(29);
    const v41 = ([-150175.65700318338,41357.99614778522,-7.925147192383583e+307,-1e-15,-310.002061066736,-1.0753367136516623,1.0]).fill;
FuzzerInjectionPoint(30);
    v41.length = v41;
FuzzerInjectionPoint(31);
    v41.call(4294967296);
FuzzerInjectionPoint(32);
    const v43 = [4294967296];
FuzzerInjectionPoint(33);
    const v52 = {

        valueOf(a45) {
FuzzerInjectionPoint(35);
            Object.defineProperty([-596992.2717851705,1.3656356845740762e+308], 102, { writable: true, configurable: true, enumerable: true, value: 127 });
FuzzerInjectionPoint(36);
            let v48 = 1.821795989686298e+307;
FuzzerInjectionPoint(37);
            for (let v49 = 0; v49 < 5; v49++) {
FuzzerInjectionPoint(38);
                try { ("toSorted").match(...v49); } catch (e) {}
FuzzerInjectionPoint(39);
                --v48;
FuzzerInjectionPoint(40);
            }
FuzzerInjectionPoint(41);
            %VerifyType(v43);
FuzzerInjectionPoint(42);
        },

    };
FuzzerInjectionPoint(44);
    v52.valueOf();
FuzzerInjectionPoint(45);
    Date.UTC();
FuzzerInjectionPoint(46);
    for (let v57 = 0; v57 < 5; v57++) {
FuzzerInjectionPoint(47);
        v57 >>> v57;
FuzzerInjectionPoint(48);
        function f60() {
FuzzerInjectionPoint(49);
            const v61 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(50);
            for (let v62 = 0; v62 < 5; v62++) {
FuzzerInjectionPoint(51);
                -v41;
FuzzerInjectionPoint(52);
            }
FuzzerInjectionPoint(53);
            Math.fround(v61);
FuzzerInjectionPoint(54);
            const v68 = (-65536) ** -65536;
FuzzerInjectionPoint(55);
            v68 * v68;
FuzzerInjectionPoint(56);
            Math.atanh(-2.0);
FuzzerInjectionPoint(57);
            for (let v71 = 0; v71 < 5; v71++) {
FuzzerInjectionPoint(58);
                901183.0124282748 & v71;
FuzzerInjectionPoint(59);
                v61[v71];
FuzzerInjectionPoint(60);
            }
FuzzerInjectionPoint(61);
            return f60;
FuzzerInjectionPoint(62);
        }
FuzzerInjectionPoint(63);
        f60();
FuzzerInjectionPoint(64);
        %OptimizeMaglevOnNextCall(f60);
FuzzerInjectionPoint(65);
        v38[v57];
FuzzerInjectionPoint(66);
        /Aa|bc/mdi;
FuzzerInjectionPoint(67);
    }
FuzzerInjectionPoint(68);
}
FuzzerInjectionPoint(69);
f37();
FuzzerInjectionPoint(70);
f37();
FuzzerInjectionPoint(71);
%OptimizeMaglevOnNextCall(f37);
FuzzerInjectionPoint(72);
f37();