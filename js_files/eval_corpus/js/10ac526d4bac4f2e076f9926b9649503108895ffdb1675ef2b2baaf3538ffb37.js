
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(2);
    function f7() {
FuzzerInjectionPoint(3);
        for (let [i11, i12] = (() => {
FuzzerInjectionPoint(4);
                0 ^ 0;
FuzzerInjectionPoint(5);
                return [0, 10];
FuzzerInjectionPoint(6);
            })();

            (() => {
FuzzerInjectionPoint(8);
                const v13 = i11 < i12;
FuzzerInjectionPoint(9);
                !v13;
FuzzerInjectionPoint(10);
                return v13;
FuzzerInjectionPoint(11);
            })();

            (() => {
FuzzerInjectionPoint(13);
                const v17 = i11++;
FuzzerInjectionPoint(14);
                v17 >>> v17;
FuzzerInjectionPoint(15);
                i12--;
FuzzerInjectionPoint(16);
            })()) {
FuzzerInjectionPoint(17);
            const v22 = [Infinity,0.4761088559953277,1.775746044000269e+308,-5.0,121.20958743215851];
FuzzerInjectionPoint(18);
            v22[1];
FuzzerInjectionPoint(19);
            try { v22.reduce(i11); } catch (e) {}
FuzzerInjectionPoint(20);
            const v26 = new Float32Array(v22);
FuzzerInjectionPoint(21);
            v26[1] = v26;
FuzzerInjectionPoint(22);
        }
FuzzerInjectionPoint(23);
        function F27() {
FuzzerInjectionPoint(24);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(25);
        }
FuzzerInjectionPoint(26);
        function f29() {
FuzzerInjectionPoint(27);
            function f30(a31) {
FuzzerInjectionPoint(28);
                F27 > a31;
FuzzerInjectionPoint(29);
                return f29;
FuzzerInjectionPoint(30);
            }
FuzzerInjectionPoint(31);
        }
FuzzerInjectionPoint(32);
    }
FuzzerInjectionPoint(33);
    f7();
FuzzerInjectionPoint(34);
    f7();
FuzzerInjectionPoint(35);
    %OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(36);
    f7();
FuzzerInjectionPoint(37);
}
FuzzerInjectionPoint(38);
f3();