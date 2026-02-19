
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return true;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v5 = [8,-12,2,-2,1000,13,-65535,2147483649,2147483647,-13];
FuzzerInjectionPoint(5);
try { v5.reduceRight(24858); } catch (e) {}
FuzzerInjectionPoint(6);
[-1707150827,1,60932,536870889,-4294967297,-2147483647];
FuzzerInjectionPoint(7);
const v8 = [59547];
FuzzerInjectionPoint(8);
try { v8.flatMap(24858); } catch (e) {}
FuzzerInjectionPoint(9);
const v10 = [1,-1,6];
FuzzerInjectionPoint(10);
const v11 = [-65535,-20229];
FuzzerInjectionPoint(11);
const v12 = [12,0,48485,-15,3,4294967296,-1239591418,64];
FuzzerInjectionPoint(12);
v12[5] = v12;
FuzzerInjectionPoint(13);
[536870889,-4294967295,2045245983,128,0];
FuzzerInjectionPoint(14);
[16,0,1648687821,127];
FuzzerInjectionPoint(15);
([-1,1024,-1613679880])[1];
FuzzerInjectionPoint(16);
const v17 = {};
FuzzerInjectionPoint(17);
v17.length = v11;
FuzzerInjectionPoint(18);
function f18() {
FuzzerInjectionPoint(19);
    [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(20);
    for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(21);
        v12[4] <<= 0;
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
    const v22 = ([-150175.65700318338,41357.99614778522,-7.925147192383583e+307,-1e-15,-310.002061066736,-1.0753367136516623,1.0]).fill;
FuzzerInjectionPoint(24);
    try { v22(0); } catch (e) {}
FuzzerInjectionPoint(25);
    const v24 = v22.call(v17);
FuzzerInjectionPoint(26);
    v24.e = v24;
FuzzerInjectionPoint(27);
    const v25 = [f18,f18];
FuzzerInjectionPoint(28);
    const v28 = {

        valueOf(a27) {
FuzzerInjectionPoint(30);
            %VerifyType(v25);
FuzzerInjectionPoint(31);
            return a27;
FuzzerInjectionPoint(32);
        },

    };
FuzzerInjectionPoint(34);
    for (let v29 = 0; v29 < 5; v29++) {
FuzzerInjectionPoint(35);
        function f30() {
FuzzerInjectionPoint(36);
            const v31 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(37);
            try { v31.slice(v10, -1427297917); } catch (e) {}
FuzzerInjectionPoint(38);
            for (let v33 = 0; v33 < 5; v33++) {
FuzzerInjectionPoint(39);
                v33 & v33;
FuzzerInjectionPoint(40);
                const v35 = v31[0];
FuzzerInjectionPoint(41);
                v35 != v35;
FuzzerInjectionPoint(42);
            }
FuzzerInjectionPoint(43);
            return f18;
FuzzerInjectionPoint(44);
        }
FuzzerInjectionPoint(45);
        f30().length;
FuzzerInjectionPoint(46);
    }
FuzzerInjectionPoint(47);
    return f18;
FuzzerInjectionPoint(48);
}
FuzzerInjectionPoint(49);
const v39 = f18();
FuzzerInjectionPoint(50);
f18();
FuzzerInjectionPoint(51);
%OptimizeMaglevOnNextCall(v39);
FuzzerInjectionPoint(52);
f18();