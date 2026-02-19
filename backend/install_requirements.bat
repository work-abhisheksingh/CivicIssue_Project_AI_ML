@echo off
echo Upgrading pip, setuptools, and wheel...
python -m pip install --upgrade pip setuptools wheel

echo.
echo Installing numpy first (required for scikit-learn)...
pip install numpy

echo.
echo Installing scikit-learn...
pip install scikit-learn

echo.
echo Installing remaining requirements...
pip install -r requirements.txt

echo.
echo Installation complete!
