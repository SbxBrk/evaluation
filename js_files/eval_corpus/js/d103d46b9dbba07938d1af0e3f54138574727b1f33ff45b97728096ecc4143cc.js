
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Date();
FuzzerInjectionPoint(2);
const v2 = [Date];
FuzzerInjectionPoint(3);
const v3 = [v2];
FuzzerInjectionPoint(4);
v3.copyWithin(v1, v3);
FuzzerInjectionPoint(5);
try {
FuzzerInjectionPoint(6);
    new Date();
FuzzerInjectionPoint(7);
} catch(e6) {
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
[-6];
FuzzerInjectionPoint(10);
[10,-9223372036854775808,-1,225191887,-3];
FuzzerInjectionPoint(11);
const v9 = [2,7,-11,1923802570];
FuzzerInjectionPoint(12);
[v3,Date,v2,v3,Date];
FuzzerInjectionPoint(13);
try { Uint8Array.values(); } catch (e) {}
FuzzerInjectionPoint(14);
-1114145705 >>> -1114145705;
FuzzerInjectionPoint(15);
try {
FuzzerInjectionPoint(16);
    Date % Date;
FuzzerInjectionPoint(17);
} catch(e20) {
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
BigInt64Array.BYTES_PER_ELEMENT = BigInt64Array;
FuzzerInjectionPoint(20);
new BigInt64Array(4096);
FuzzerInjectionPoint(21);
let v23 = 3863;
FuzzerInjectionPoint(22);
v23++;
FuzzerInjectionPoint(23);
try { Uint32Array(Uint32Array, v9, Uint32Array); } catch (e) {}
FuzzerInjectionPoint(24);
new Uint32Array(v23);
FuzzerInjectionPoint(25);
function f29(a30, a31, a32) {
FuzzerInjectionPoint(26);
    function f34() {
FuzzerInjectionPoint(27);
        const v35 = [512,9];
FuzzerInjectionPoint(28);
        v35[1] = v35;
FuzzerInjectionPoint(29);
        let v37 = Math.round(Math);
FuzzerInjectionPoint(30);
        v37--;
FuzzerInjectionPoint(31);
        function F39(a41, a42) {
FuzzerInjectionPoint(32);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(33);
            this.propertyIsEnumerable(this);
FuzzerInjectionPoint(34);
            a41 / a41;
FuzzerInjectionPoint(35);
            a42 ?? a42;
FuzzerInjectionPoint(36);
        }
FuzzerInjectionPoint(37);
        const v46 = new F39(v37);
FuzzerInjectionPoint(38);
        const t37 = v46?.constructor;
FuzzerInjectionPoint(39);
        new t37(v2, Set);
FuzzerInjectionPoint(40);
        return v35;
FuzzerInjectionPoint(41);
    }
FuzzerInjectionPoint(42);
    const v49 = f34();
FuzzerInjectionPoint(43);
    try { v49.push(a32); } catch (e) {}
FuzzerInjectionPoint(44);
    f34();
FuzzerInjectionPoint(45);
    %OptimizeMaglevOnNextCall(f34);
FuzzerInjectionPoint(46);
    f34();
FuzzerInjectionPoint(47);
    const v53 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(48);
    class C54 extends Set {

        [v53] = v53;

    }
FuzzerInjectionPoint(51);
    "-12224" in C54;
FuzzerInjectionPoint(52);
    for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(53);
        function f56() {
FuzzerInjectionPoint(54);
            const v59 = {

                set b(a58) {
FuzzerInjectionPoint(56);
                },

            };
FuzzerInjectionPoint(58);
            return "-12224";
FuzzerInjectionPoint(59);
        }
FuzzerInjectionPoint(60);
        const v60 = f56();
FuzzerInjectionPoint(61);
        try { v60.toWellFormed(); } catch (e) {}
FuzzerInjectionPoint(62);
        f56();
FuzzerInjectionPoint(63);
        %PrepareFunctionForOptimization(f56);
FuzzerInjectionPoint(64);
        f56();
FuzzerInjectionPoint(65);
        %OptimizeMaglevOnNextCall(f56);
FuzzerInjectionPoint(66);
        f56();
FuzzerInjectionPoint(67);
    }
FuzzerInjectionPoint(68);
    return a32;
FuzzerInjectionPoint(69);
}
FuzzerInjectionPoint(70);
const v65 = f29("-12224", f29, "-12224");
FuzzerInjectionPoint(71);
try { v65.codePointAt(Date); } catch (e) {}
FuzzerInjectionPoint(72);
let v68 = 6;
FuzzerInjectionPoint(73);
with (11) {
FuzzerInjectionPoint(74);
    v68 -= 13;
FuzzerInjectionPoint(75);
}
FuzzerInjectionPoint(76);
const v70 = f29();
FuzzerInjectionPoint(77);
v70 ?? v70;
FuzzerInjectionPoint(78);
%OptimizeFunctionOnNextCall(f29);
FuzzerInjectionPoint(79);
f29();