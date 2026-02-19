
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = [65535,16,-23031,-43010];
FuzzerInjectionPoint(5);
class C3 {

    o(a5, a6, a7, a8) {
FuzzerInjectionPoint(7);
        const v12 = {

            p(a10, a11) {
FuzzerInjectionPoint(9);
            },

        };
FuzzerInjectionPoint(11);
    }

}
FuzzerInjectionPoint(13);
try { new C3(); } catch (e) {}
FuzzerInjectionPoint(14);
const v16 = new Uint16Array(3873);
FuzzerInjectionPoint(15);
v16.a = v16;
FuzzerInjectionPoint(16);
try { ("4294967296").padStart("4294967296"); } catch (e) {}
FuzzerInjectionPoint(17);
new C3();
FuzzerInjectionPoint(18);
new C3();
FuzzerInjectionPoint(19);
const v21 = new C3();
FuzzerInjectionPoint(20);
try { v21.toLocaleString(); } catch (e) {}
FuzzerInjectionPoint(21);
function f23() {
FuzzerInjectionPoint(22);
    for (let i27 = 0, i28 = 10;

        i27 >>> i27, i28 >> i28, i27 < i28;

        (() => {
FuzzerInjectionPoint(25);
            i27 / i27;
FuzzerInjectionPoint(26);
            const v35 = i27++;
FuzzerInjectionPoint(27);
            v35 >> v35;
FuzzerInjectionPoint(28);
            i28--;
FuzzerInjectionPoint(29);
        })()) {
FuzzerInjectionPoint(30);
        i27++;
FuzzerInjectionPoint(31);
        v2[-2] >>>= i28;
FuzzerInjectionPoint(32);
    }
FuzzerInjectionPoint(33);
    const v42 = new Int8Array(1354);
FuzzerInjectionPoint(34);
    v42[921];
FuzzerInjectionPoint(35);
    return 1354;
FuzzerInjectionPoint(36);
}
FuzzerInjectionPoint(37);
f23();
FuzzerInjectionPoint(38);
f23();
FuzzerInjectionPoint(39);
%OptimizeMaglevOnNextCall(f23);
FuzzerInjectionPoint(40);
new Float32Array([Infinity,0.4761088559953277,1.775746044000269e+308,-5.0,121.20958743215851]);
FuzzerInjectionPoint(41);
const v51 = new Float64Array(13);
FuzzerInjectionPoint(42);
v51[7];
FuzzerInjectionPoint(43);
new Float32Array(v51);
FuzzerInjectionPoint(44);
f23();